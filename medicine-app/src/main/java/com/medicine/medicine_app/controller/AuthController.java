
package com.medicine.medicine_app.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.medicine.medicine_app.dto.AuthResponse;
import com.medicine.medicine_app.dto.LoginRequest;
import com.medicine.medicine_app.dto.RegisterRequest;
import com.medicine.medicine_app.dto.UserResponse;
import com.medicine.medicine_app.entity.User;
import com.medicine.medicine_app.security.JwtService;
import com.medicine.medicine_app.service.UserService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final JwtService jwtService;

    public AuthController(
            UserService userService,
            JwtService jwtService) {

        this.userService = userService;
        this.jwtService = jwtService;
    }

    // Normal User Registration
    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(
            @RequestBody RegisterRequest request) {

        User user = userService.registerUser(request);

        UserResponse response = new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Pharmacy Account Registration
    @PostMapping("/register/pharmacy")
    public ResponseEntity<UserResponse> registerPharmacy(
            @RequestBody RegisterRequest request) {

        User user = userService.registerPharmacyUser(request);

        UserResponse response = new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // User and Pharmacy Login
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @RequestBody LoginRequest request) {

        User user = userService.loginUser(request);

        String token = jwtService.generateToken(user.getEmail());

        UserResponse userResponse = new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole()
        );

        AuthResponse authResponse =
                new AuthResponse(token, userResponse);

        return ResponseEntity.ok(authResponse);
    }
}
