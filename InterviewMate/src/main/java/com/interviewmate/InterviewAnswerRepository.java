
package com.interviewmate;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface InterviewAnswerRepository
        extends JpaRepository<InterviewAnswer, Long> {

    boolean existsByUserEmailAndQuestionId(
            String userEmail, Long questionId);

    Optional<InterviewAnswer> findByUserEmailAndQuestionId(
            String userEmail, Long questionId);

    long countByUserEmail(String userEmail);
}
