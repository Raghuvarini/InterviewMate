package com.interviewmate;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface MockInterviewAnswerRepository
        extends JpaRepository<MockInterviewAnswer, Long> {

    Optional<MockInterviewAnswer> findByMockInterviewIdAndQuestionId(
            Long mockInterviewId, Long questionId);

    List<MockInterviewAnswer> findAllByMockInterviewIdOrderBySubmittedAt(
            Long mockInterviewId);

    boolean existsByMockInterviewIdAndQuestionId(
            Long mockInterviewId, Long questionId);
}
