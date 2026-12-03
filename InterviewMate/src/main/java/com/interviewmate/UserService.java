package com.interviewmate;

public interface UserService {

    User registerUser(User user);

    String loginUser(LoginRequest request);

    UserProfileResponse getUserProfile(String email);
}
