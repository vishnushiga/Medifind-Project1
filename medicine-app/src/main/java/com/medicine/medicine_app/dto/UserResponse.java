package com.medicine.medicine_app.dto;

import com.medicine.medicine_app.entity.Role;

public class UserResponse {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private Role role;

    public UserResponse() {
    }

    public UserResponse(Long id, String name, String email, String phone, Role role) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.role = role;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getPhone() {
        return phone;
    }

    public Role getRole() {
        return role;
    }
}
