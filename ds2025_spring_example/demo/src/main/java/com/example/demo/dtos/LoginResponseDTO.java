package com.example.demo.dtos;

import java.util.UUID;

public class LoginResponseDTO {
    private String token;
    private String username;
    private String role;
    private UUID userId;

    public LoginResponseDTO(String token, String username, String role, UUID userId) {
        this.token = token;
        this.username = username;
        this.role = role;
        this.userId = userId;
    }

    public String getToken() {
        return token;
    }

    public String getUsername() {
        return username;
    }

    public String getRole() {
        return role;
    }

    public UUID getUserId() {
        return userId;
    }
}
