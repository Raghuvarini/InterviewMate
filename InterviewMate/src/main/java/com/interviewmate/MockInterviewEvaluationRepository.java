package com.interviewmate;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface MockInterviewEvaluationRepository
        extends JpaRepository<MockInterviewEvaluation, Long> {

    Optional<MockInterviewEvaluation>
    findByMockInterviewIdAndQuestionId(
            Long mockInterviewId,
            Long questionId);

    List<MockInterviewEvaluation>
    findAllByMockInterviewIdOrderByEvaluatedAtAsc(
            Long mockInterviewId);
}