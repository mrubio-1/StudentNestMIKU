package com.studentnest.backend.profiles;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/profiles")
public class ProfileController
{
    private ProfileRepository profileRepository;

    public ProfileController(ProfileRepository profileRepository)
    {
        this.profileRepository = profileRepository;
    }

    @GetMapping
    public List<Profile> getAllProfiles()
    {
        return profileRepository.findAll();
    }

    @GetMapping("/{id}")
    public Profile getProfileById(@PathVariable Long id)
    {
        return profileRepository.findById(id).orElse(null);
    }

    @PostMapping
    public Profile createProfile(@RequestBody Profile profile)
    {
        return profileRepository.save(profile);
    }

    @PutMapping("/{id}")
    public Profile updateProfile(@PathVariable Long id, @RequestBody Profile newProfile)
    {
        Profile oldProfile = profileRepository.findById(id).orElse(null);

        if (oldProfile == null)
        {
            return null;
        }

        oldProfile.setBio(newProfile.getBio());
        oldProfile.setMajor(newProfile.getMajor());
        oldProfile.setClassification(newProfile.getClassification());
        oldProfile.setSleepSchedule(newProfile.getSleepSchedule());
        oldProfile.setCleanlinessLevel(newProfile.getCleanlinessLevel());

        return profileRepository.save(oldProfile);
    }
}