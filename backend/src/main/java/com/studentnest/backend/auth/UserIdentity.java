package com.studentnest.backend.auth;

public record UserIdentity(
        String uid,
        String email,
        String displayName,
        boolean emailVerified
) {
}
