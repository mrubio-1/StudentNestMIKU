package com.studentnest.backend.profiles;

import com.studentnest.backend.auth.CurrentUserService;
import com.studentnest.backend.auth.UserIdentity;
import com.studentnest.backend.users.UserService;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/profiles")
public class ProfileController
{
    private final CurrentUserService currentUserService;
    private final ProfileRepository profileRepository;
    private final UserService userService;

    public ProfileController(
            CurrentUserService currentUserService,
            ProfileRepository profileRepository,
            UserService userService
    ) {
        this.currentUserService = currentUserService;
        this.profileRepository = profileRepository;
        this.userService = userService;
    }

    @GetMapping
    public List<ProfileResponse> getProfiles(HttpServletRequest request)
    {
        currentUserService.requireVerifiedStudent(request);

        return profileRepository.findAll()
                .stream()
                .map(ProfileResponse::from)
                .toList();
    }

    @GetMapping("/me")
    @Transactional
    public ProfileResponse getMyProfile(HttpServletRequest request)
    {
        UserIdentity identity = currentUserService.requireVerifiedStudent(request);
        userService.upsert(identity);

        return ProfileResponse.from(findOrCreateProfile(identity));
    }

    @GetMapping("/{id}")
    public ProfileResponse getProfileById(@PathVariable String id, HttpServletRequest request)
    {
        currentUserService.requireVerifiedStudent(request);

        Profile profile = profileRepository
                .findByUserUid(id)
                .orElseGet(() -> findByDatabaseId(id));

        return ProfileResponse.from(profile);
    }

    @PutMapping("/me")
    @Transactional
    public ProfileResponse updateMyProfile(
            @RequestBody ProfileRequest profileRequest,
            HttpServletRequest request
    ) {
        UserIdentity identity = currentUserService.requireVerifiedStudent(request);
        userService.upsert(identity);

        Profile profile = findOrCreateProfile(identity);
        applyProfileRequest(profile, profileRequest, identity);

        return ProfileResponse.from(profileRepository.save(profile));
    }

    private Profile findByDatabaseId(String id)
    {
        try
        {
            return profileRepository.findById(Long.valueOf(id))
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Profile not found."));
        }
        catch (NumberFormatException error)
        {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Profile not found.");
        }
    }

    private Profile findOrCreateProfile(UserIdentity identity)
    {
        return profileRepository.findByUserUid(identity.uid())
                .orElseGet(() -> {
                    Profile profile = new Profile();
                    profile.setUserUid(identity.uid());
                    profile.setEmail(identity.email().toLowerCase());
                    profile.setDisplayName(defaultName(identity));
                    profile.setLocation("Baton Rouge, LA");
                    return profileRepository.save(profile);
                });
    }

    private void applyProfileRequest(Profile profile, ProfileRequest profileRequest, UserIdentity identity)
    {
        profile.setUserUid(identity.uid());
        profile.setEmail(identity.email().toLowerCase());
        profile.setDisplayName(valueOrFallback(profileRequest.displayName(), defaultName(identity)));
        profile.setMajor(profileRequest.major());
        profile.setYear(profileRequest.year());
        profile.setBudget(profileRequest.budget());
        profile.setMoveIn(profileRequest.moveIn());
        profile.setLocation(profileRequest.location());
        profile.setBio(profileRequest.bio());
        profile.setLifestyle(profileRequest.lifestyle());
        profile.setCompletedOnboarding(Boolean.TRUE.equals(profileRequest.completedOnboarding()));
    }

    private String defaultName(UserIdentity identity)
    {
        if (identity.displayName() != null && !identity.displayName().isBlank())
        {
            return identity.displayName();
        }

        return identity.email().split("@")[0];
    }

    private String valueOrFallback(String value, String fallback)
    {
        return value == null || value.isBlank() ? fallback : value;
    }

    public record ProfileRequest(
            String id,
            String displayName,
            String email,
            String major,
            String year,
            String bio,
            String budget,
            String moveIn,
            String location,
            Lifestyle lifestyle,
            Boolean completedOnboarding
    ) {
    }

    public record ProfileResponse(
            String id,
            String displayName,
            String email,
            String major,
            String year,
            String bio,
            String budget,
            String moveIn,
            String location,
            Lifestyle lifestyle,
            boolean completedOnboarding
    ) {
        public static ProfileResponse from(Profile profile)
        {
            return new ProfileResponse(
                    profile.getUserUid(),
                    profile.getDisplayName(),
                    profile.getEmail(),
                    profile.getMajor(),
                    profile.getYear(),
                    profile.getBio(),
                    profile.getBudget(),
                    profile.getMoveIn(),
                    profile.getLocation(),
                    profile.getLifestyle(),
                    profile.isCompletedOnboarding()
            );
        }
    }
}
