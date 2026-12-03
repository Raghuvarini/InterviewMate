package com.interviewmate;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.databind.ObjectMapper;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/mock-interviews")
public class MockInterviewEvaluationController {

    private final MockInterviewRepository mockInterviewRepository;
    private final MockInterviewAnswerRepository answerRepository;
    private final MockInterviewQuestionRepository mockQuestionRepository;
    private final QuestionRepository questionRepository;
    private final MockInterviewEvaluationRepository evaluationRepository;
    private final GroqService groqService;
    private final ObjectMapper objectMapper;

    public MockInterviewEvaluationController(
            MockInterviewRepository mockInterviewRepository,
            MockInterviewAnswerRepository answerRepository,
            MockInterviewQuestionRepository mockQuestionRepository,
            QuestionRepository questionRepository,
            MockInterviewEvaluationRepository evaluationRepository,
            GroqService groqService) {

        this.mockInterviewRepository = mockInterviewRepository;
        this.answerRepository = answerRepository;
        this.mockQuestionRepository = mockQuestionRepository;
        this.questionRepository = questionRepository;
        this.evaluationRepository = evaluationRepository;
        this.groqService = groqService;
        this.objectMapper = new ObjectMapper();
    }

    // Convert String or Number values into Double
    private Double getNumericValue(Map<String, Object> result, String key) {
        Object value = result.get(key);

        if (value == null) {
            return 0.0;
        }

        return Double.parseDouble(value.toString());
    }

    @PostMapping("/{interviewId}/evaluate/{questionId}")
    public ResponseEntity<?> evaluateMockAnswer(
            @PathVariable Long interviewId,
            @PathVariable Long questionId,
            @AuthenticationPrincipal String email) {

        MockInterview interview = mockInterviewRepository
                .findById(interviewId)
                .orElse(null);

        if (interview == null ||
                !interview.getUserEmail().equals(email)) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Interview not found"));
        }

        List<MockInterviewQuestion> assignedQuestions =
                mockQuestionRepository
                .findAllByMockInterviewIdOrderBySequenceNumber(interviewId);

        boolean assigned = assignedQuestions.stream()
                .anyMatch(q -> q.getQuestionId().equals(questionId));

        if (!assigned) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Question not assigned to this interview"));
        }

        MockInterviewAnswer answer = answerRepository
                .findByMockInterviewIdAndQuestionId(interviewId, questionId)
                .orElse(null);

        if (answer == null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Please submit your answer first"));
        }

        Question question = questionRepository
                .findById(questionId)
                .orElse(null);

        if (question == null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Question not found"));
        }

        try {

            Map<String, Object> result = groqService.evaluateAnswer(
                    question.getQuestionText(),
                    question.getAnswer(),
                    answer.getAnswerText()
            );

            MockInterviewEvaluation evaluation =
                    evaluationRepository
                    .findByMockInterviewIdAndQuestionId(interviewId, questionId)
                    .orElse(new MockInterviewEvaluation());

            evaluation.setMockInterviewId(interviewId);
            evaluation.setUserEmail(email);
            evaluation.setQuestionId(questionId);

            evaluation.setScore(getNumericValue(result, "score"));
            evaluation.setCorrectness(getNumericValue(result, "correctness"));
            evaluation.setCompleteness(getNumericValue(result, "completeness"));
            evaluation.setRelevance(getNumericValue(result, "relevance"));
            evaluation.setClarity(getNumericValue(result, "clarity"));

            evaluation.setFeedback(
                    String.valueOf(result.get("feedback")));

            evaluation.setMissingPoints(
                    objectMapper.writeValueAsString(
                            result.get("missingPoints")));

            evaluation.setImprovedAnswer(
                    String.valueOf(result.get("improvedAnswer")));

            evaluation.setEvaluatedAt(LocalDateTime.now());

            MockInterviewEvaluation savedEvaluation =
                    evaluationRepository.save(evaluation);

            return ResponseEntity.ok(Map.of(
                    "message", "Mock interview answer evaluated successfully",
                    "evaluation", savedEvaluation
            ));

        } catch (Exception e) {

            return ResponseEntity.internalServerError()
                    .body(Map.of(
                            "message", "Evaluation failed",
                            "error", e.getMessage()
                    ));
        }
    }
    @GetMapping("/{interviewId}/evaluations")
    public ResponseEntity<?> getEvaluationHistory(
            @PathVariable Long interviewId,
            @AuthenticationPrincipal String email) {

        MockInterview interview = mockInterviewRepository
                .findById(interviewId)
                .orElse(null);

        if (interview == null ||
                !interview.getUserEmail().equals(email)) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Interview not found"));
        }

        List<MockInterviewEvaluation> evaluations =
                evaluationRepository
                .findAllByMockInterviewIdOrderByEvaluatedAtAsc(interviewId);

        return ResponseEntity.ok(evaluations);
    }
}
