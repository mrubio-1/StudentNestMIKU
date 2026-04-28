package com.studentnest.backend.users;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class UserController
{
    @GetMapping("/api/me")
    public String getMe()
    {
        return "User API is working";
    }
}