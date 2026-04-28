package com.studentnest.backend.users;

import com.studentnest.backend.auth.UserIdentity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService
{
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository)
    {
        this.userRepository = userRepository;
    }

    @Transactional
    public User upsert(UserIdentity identity)
    {
        User user = userRepository
                .findByFirebaseUid(identity.uid())
                .or(() -> userRepository.findByEmailIgnoreCase(identity.email()))
                .orElseGet(User::new);

        user.setFirebaseUid(identity.uid());
        user.setEmail(identity.email().toLowerCase());

        if (identity.displayName() != null && !identity.displayName().isBlank())
        {
            user.setFullName(identity.displayName());
        }

        user.setEmailVerified(identity.emailVerified());

        return userRepository.save(user);
    }
}
