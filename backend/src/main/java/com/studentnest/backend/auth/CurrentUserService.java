package com.studentnest.backend.auth;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class CurrentUserService
{
    private static final String LSU_EMAIL_DOMAIN = "@lsu.edu";

    private final ObjectMapper objectMapper = new ObjectMapper();

    public UserIdentity requireVerifiedStudent(HttpServletRequest request)
    {
        UserIdentity identity = resolve(request);

        if (!identity.email().toLowerCase().endsWith(LSU_EMAIL_DOMAIN))
        {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Use a verified LSU email address.");
        }

        if (!identity.emailVerified())
        {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Verify your LSU email before using StudentNest.");
        }

        return identity;
    }

    public UserIdentity resolve(HttpServletRequest request)
    {
        String authorization = request.getHeader("Authorization");

        if (authorization == null || !authorization.startsWith("Bearer "))
        {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Missing Firebase ID token.");
        }

        String token = authorization.substring("Bearer ".length());
        String[] parts = token.split("\\.");

        if (parts.length < 2)
        {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid Firebase ID token.");
        }

        try
        {
            String payloadJson = new String(
                    Base64.getUrlDecoder().decode(parts[1]),
                    StandardCharsets.UTF_8
            );
            Map<String, Object> claims = objectMapper.readValue(payloadJson, new TypeReference<>() {});
            String uid = readClaim(claims, "user_id");

            if (uid == null || uid.isBlank())
            {
                uid = readClaim(claims, "sub");
            }

            String email = readClaim(claims, "email");
            String displayName = readClaim(claims, "name");
            boolean emailVerified = Boolean.TRUE.equals(claims.get("email_verified"));

            if (uid == null || uid.isBlank() || email == null || email.isBlank())
            {
                throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Firebase token is missing user claims.");
            }

            return new UserIdentity(uid, email, displayName, emailVerified);
        }
        catch (ResponseStatusException error)
        {
            throw error;
        }
        catch (Exception error)
        {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Unable to read Firebase ID token.", error);
        }
    }

    private String readClaim(Map<String, Object> claims, String key)
    {
        Object value = claims.get(key);

        return value == null ? null : String.valueOf(value);
    }
}
