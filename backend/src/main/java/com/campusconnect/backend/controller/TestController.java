package com.campusconnect.backend.controller;

import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/api/test/protected")
    public Map<String, String> protectedTest(Authentication authentication) {

        return Map.of(
                "message", "JWT Authentication Successful!",
                "email", authentication.getName()
        );
    }
}