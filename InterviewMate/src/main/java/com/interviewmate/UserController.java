package com.interviewmate;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // User Registration
    @PostMapping("/register")
    public ResponseEntity<String> registerUser(
            @Valid @RequestBody RegisterRequest request) {

        User user = new User(
                request.getName(),
                request.getEmail(),
                request.getPassword()
        );

        userService.registerUser(user);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body("Registration successful");
    }

    // User Login
    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> loginUser(
            @Valid @RequestBody LoginRequest request) {

        String token = userService.loginUser(request);

        return ResponseEntity.ok(
                Map.of(
                        "message", "Login successful",
                        "tokenType", "Bearer",
                        "token", token
                )
        );
    }

    // Get Logged-in User Profile
    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> getUserProfile(
            @AuthenticationPrincipal String email) {

        UserProfileResponse profile =
                userService.getUserProfile(email);

        return ResponseEntity.ok(profile);
    }
}
