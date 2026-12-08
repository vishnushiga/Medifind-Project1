
package com.medicine.medicine_app.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.medicine.medicine_app.dto.RegisterRequest;
import com.medicine.medicine_app.dto.LoginRequest;
import com.medicine.medicine_app.entity.Role;
import com.medicine.medicine_app.entity.User;
import com.medicine.medicine_app.repository.UserRepository;
import com.medicine.medicine_app.exceptionn.InvalidCredentialsException;
import com.medicine.medicine_app.exceptionn.EmailAlreadyRegisteredException;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Normal User Registration
    public User registerUser(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyRegisteredException(
                "Email already registered"
            );
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(
            passwordEncoder.encode(request.getPassword())
        );
        user.setPhone(request.getPhone());
        user.setRole(Role.USER);

        return userRepository.save(user);
    }

    // Pharmacy Account Registration
    public User registerPharmacyUser(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyRegisteredException(
                "Email already registered"
            );
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(
            passwordEncoder.encode(request.getPassword())
        );
        user.setPhone(request.getPhone());
        user.setRole(Role.PHARMACY);

        return userRepository.save(user);
    }

    // User Login
    public User loginUser(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() ->
                new InvalidCredentialsException(
                    "Invalid email or password"
                )
            );

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new InvalidCredentialsException(
                "Invalid email or password"
            );
        }

        return user;
    }
}
