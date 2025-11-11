package com.example.demo.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class PersonChangePasswordDTO {

    @NotBlank(message = "currentPassword cannot be blank")
    private String currentPassword;

    @NotBlank(message = "newPassword cannot be blank")
    @Size(min = 4, message = "newPassword must be at least 4 characters long")
    private String newPassword;

    public PersonChangePasswordDTO() {}

    public String getCurrentPassword() {
        return currentPassword;
    }

    public void setCurrentPassword(String currentPassword) {
        this.currentPassword = currentPassword;
    }

    public String getNewPassword() {
        return newPassword;
    }

    public void setNewPassword(String newPassword) {
        this.newPassword = newPassword;
    }
}
