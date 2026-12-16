package com.campusconnect.backend.dto;

public class AuthResponse {

    private String message;
    private String fullName;
    private String email;
    private String role;
    private String token;
    private Long userId;

    public AuthResponse(
            String message,
            String fullName,
            String email,
            String role) {
        this(message, fullName, email, role, null, null);
    }

    public AuthResponse(
            String message,
            String fullName,
            String email,
            String role,
            String token) {
        this(message, fullName, email, role, token, null);
    }

    public AuthResponse(
            String message,
            String fullName,
            String email,
            String role,
            String token,
            Long userId) {

        this.message = message;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
        this.token = token;
        this.userId = userId;
    }

    public String getMessage() {
        return message;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }

    public String getToken() {
        return token;
    }

    public Long getUserId() {
        return userId;
    }
}