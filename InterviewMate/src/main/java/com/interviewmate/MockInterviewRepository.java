package com.interviewmate;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface MockInterviewRepository
        extends JpaRepository<MockInterview, Long> {

    // Get all mock interviews of a particular user
    List<MockInterview> findAllByUserEmailOrderByStartedAtDesc(
            String userEmail);

    // Count completed mock interviews of a particular user
    long countByUserEmailAndStatus(
            String userEmail, String status);
}