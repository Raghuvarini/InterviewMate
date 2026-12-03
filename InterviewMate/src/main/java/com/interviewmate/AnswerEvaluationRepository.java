package com.interviewmate;

import java.util.Optional;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface AnswerEvaluationRepository
        extends JpaRepository<AnswerEvaluation, Long> {

    Optional<AnswerEvaluation> findByUserEmailAndQuestionId(
            String userEmail, Long questionId);
    
    List<AnswerEvaluation> findAllByUserEmailOrderByEvaluatedAtDesc(
            String userEmail);

}
