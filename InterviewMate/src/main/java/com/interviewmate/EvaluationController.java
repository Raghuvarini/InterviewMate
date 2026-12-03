package com.interviewmate;

import java.util.Map;
import java.util.List;
import java.util.ArrayList;
import java.util.LinkedHashMap;


import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import com.fasterxml.jackson.databind.ObjectMapper;

@RestController
@RequestMapping("/api/evaluation")
public class EvaluationController {

    private final QuestionRepository questionRepository;
    private final InterviewAnswerRepository answerRepository;
    private final AnswerEvaluationRepository evaluationRepository;
    private final GroqService groqService;

    private final ObjectMapper objectMapper = new ObjectMapper();

    public EvaluationController(
            QuestionRepository questionRepository,
            InterviewAnswerRepository answerRepository,
            AnswerEvaluationRepository evaluationRepository,
            GroqService groqService) {

        this.questionRepository = questionRepository;
        this.answerRepository = answerRepository;
        this.evaluationRepository = evaluationRepository;
        this.groqService = groqService;
    }

    @PostMapping("/{questionId}")
    public ResponseEntity<?> evaluateAnswer(
            @PathVariable Long questionId,
            @AuthenticationPrincipal String email) {

        Question question = questionRepository.findById(questionId)
                .orElseThrow(() ->
                        new RuntimeException("Question not found"));

        InterviewAnswer submittedAnswer =
                answerRepository.findByUserEmailAndQuestionId(
                        email, questionId)
                .orElseThrow(() ->
                        new RuntimeException("Please submit your answer first"));

        Map<String, Object> evaluation = groqService.evaluateAnswer(
                question.getQuestionText(),
                question.getAnswer(),
                submittedAnswer.getAnswerText()
        );

        AnswerEvaluation savedEvaluation =
                evaluationRepository
                        .findByUserEmailAndQuestionId(email, questionId)
                        .orElse(new AnswerEvaluation());

        savedEvaluation.setUserEmail(email);
        savedEvaluation.setQuestionId(questionId);

        savedEvaluation.setScore(
                ((Number) evaluation.get("score")).intValue());

        savedEvaluation.setCorrectness(
                ((Number) evaluation.get("correctness")).intValue());

        savedEvaluation.setCompleteness(
                ((Number) evaluation.get("completeness")).intValue());

        savedEvaluation.setRelevance(
                ((Number) evaluation.get("relevance")).intValue());

        savedEvaluation.setClarity(
                ((Number) evaluation.get("clarity")).intValue());

        savedEvaluation.setFeedback(
                String.valueOf(evaluation.get("feedback")));

        try {
            savedEvaluation.setMissingPoints(
                    objectMapper.writeValueAsString(
                            evaluation.get("missingPoints")));
        } catch (Exception e) {
            throw new RuntimeException("Could not save missing points", e);
        }

        savedEvaluation.setImprovedAnswer(
                String.valueOf(evaluation.get("improvedAnswer")));

        savedEvaluation.setEvaluatedAt(
                java.time.LocalDateTime.now());

        evaluationRepository.save(savedEvaluation);

        return ResponseEntity.ok(
                Map.of("evaluation", evaluation)
        );
        
    }

@GetMapping("/history")
public ResponseEntity<?> getEvaluationHistory(
        @AuthenticationPrincipal String email) {

    List<AnswerEvaluation> evaluations =
            evaluationRepository
                    .findAllByUserEmailOrderByEvaluatedAtDesc(email);

    List<Map<String, Object>> history = new ArrayList<>();

    for (AnswerEvaluation evaluation : evaluations) {

        Question question = questionRepository
                .findById(evaluation.getQuestionId())
                .orElse(null);

        InterviewAnswer submittedAnswer = answerRepository
                .findByUserEmailAndQuestionId(
                        email, evaluation.getQuestionId())
                .orElse(null);

        Map<String, Object> item = new LinkedHashMap<>();

        item.put("id", evaluation.getId());
        item.put("questionId", evaluation.getQuestionId());

        item.put("questionText",
                question != null
                        ? question.getQuestionText()
                        : "Question not found");

        item.put("submittedAnswer",
                submittedAnswer != null
                        ? submittedAnswer.getAnswerText()
                        : "Answer not found");

        item.put("score", evaluation.getScore());
        item.put("correctness", evaluation.getCorrectness());
        item.put("completeness", evaluation.getCompleteness());
        item.put("relevance", evaluation.getRelevance());
        item.put("clarity", evaluation.getClarity());
        item.put("feedback", evaluation.getFeedback());
        item.put("missingPoints", evaluation.getMissingPoints());
        item.put("improvedAnswer", evaluation.getImprovedAnswer());
        item.put("evaluatedAt", evaluation.getEvaluatedAt());

        history.add(item);
    }

    return ResponseEntity.ok(
            Map.of("evaluations", history)
    );
}


@GetMapping("/summary")
public ResponseEntity<?> getEvaluationSummary(
        @AuthenticationPrincipal String email) {

    List<AnswerEvaluation> evaluations =
            evaluationRepository
                    .findAllByUserEmailOrderByEvaluatedAtDesc(email);

    if (evaluations.isEmpty()) {
        return ResponseEntity.ok(
                Map.of(
                        "totalEvaluations", 0,
                        "averageScore", 0.0,
                        "averageCorrectness", 0.0,
                        "averageCompleteness", 0.0,
                        "averageRelevance", 0.0,
                        "averageClarity", 0.0
                )
        );
    }

    int total = evaluations.size();

    double averageScore = evaluations.stream()
            .mapToInt(AnswerEvaluation::getScore)
            .average().orElse(0);

    double averageCorrectness = evaluations.stream()
            .mapToInt(AnswerEvaluation::getCorrectness)
            .average().orElse(0);

    double averageCompleteness = evaluations.stream()
            .mapToInt(AnswerEvaluation::getCompleteness)
            .average().orElse(0);

    double averageRelevance = evaluations.stream()
            .mapToInt(AnswerEvaluation::getRelevance)
            .average().orElse(0);

    double averageClarity = evaluations.stream()
            .mapToInt(AnswerEvaluation::getClarity)
            .average().orElse(0);

    return ResponseEntity.ok(
            Map.of(
                    "totalEvaluations", total,
                    "averageScore", averageScore,
                    "averageCorrectness", averageCorrectness,
                    "averageCompleteness", averageCompleteness,
                    "averageRelevance", averageRelevance,
                    "averageClarity", averageClarity
            )
    );
}

}
