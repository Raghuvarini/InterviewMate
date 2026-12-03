
package com.interviewmate;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

@RestController
@RequestMapping("/api/mock-interviews")
public class MockInterviewQuestionController {

    private final MockInterviewRepository mockInterviewRepository;
    private final MockInterviewQuestionRepository mockQuestionRepository;
    private final QuestionRepository questionRepository;
    private final MockInterviewAnswerRepository answerRepository;

    public MockInterviewQuestionController(
            MockInterviewQuestionRepository mockQuestionRepository,
            QuestionRepository questionRepository,
            MockInterviewRepository mockInterviewRepository,
            MockInterviewAnswerRepository answerRepository) {

        this.mockQuestionRepository = mockQuestionRepository;
        this.questionRepository = questionRepository;
        this.mockInterviewRepository = mockInterviewRepository;
        this.answerRepository = answerRepository;
    }

    // Get next unanswered question
    @GetMapping("/{interviewId}/next-question")
    public ResponseEntity<?> getNextQuestion(
            @PathVariable Long interviewId,
            @AuthenticationPrincipal String email) {

        MockInterview interview = mockInterviewRepository
                .findById(interviewId)
                .orElse(null);

        if (interview == null ||
                !email.equals(interview.getUserEmail())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Interview not found"));
        }

        List<MockInterviewQuestion> assignedQuestions =
                mockQuestionRepository
                .findAllByMockInterviewIdOrderBySequenceNumber(interviewId);

        MockInterviewQuestion nextQuestion = assignedQuestions.stream()
                .filter(q -> !answerRepository
                        .existsByMockInterviewIdAndQuestionId(
                                interviewId, q.getQuestionId()))
                .findFirst()
                .orElse(null);

        int answered = 0;

        for (MockInterviewQuestion q : assignedQuestions) {
            if (answerRepository.existsByMockInterviewIdAndQuestionId(
                    interviewId, q.getQuestionId())) {
                answered++;
            }
        }

        interview.setAnsweredQuestions(answered);

        int total = interview.getTotalQuestions() == null
                ? 0 : interview.getTotalQuestions();

        // Automatically complete when all questions are answered
        if (total > 0 && answered >= total) {
            interview.setStatus("COMPLETED");

            if (interview.getCompletedAt() == null) {
                interview.setCompletedAt(LocalDateTime.now());
            }

            mockInterviewRepository.save(interview);
        }

        MockInterviewProgressResponse response =
                new MockInterviewProgressResponse();

        int remaining = Math.max(0, total - answered);

        double percentage = total == 0
                ? 0.0
                : (answered * 100.0) / total;

        response.setInterviewId(interviewId);
        response.setTotalQuestions(total);
        response.setAnsweredQuestions(answered);
        response.setRemainingQuestions(remaining);
        response.setCompletionPercentage(percentage);
        response.setStatus(interview.getStatus());

        if (nextQuestion == null) {
            response.setMessage(
                    "Congratulations! You completed all questions.");

            return ResponseEntity.ok(response);
        }

        Question question = questionRepository
                .findById(nextQuestion.getQuestionId())
                .orElse(null);

        if (question == null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Question not found"));
        }

        MockInterviewQuestionResponse questionResponse =
                new MockInterviewQuestionResponse(
                        question.getId(),
                        nextQuestion.getRoundType(),
                        nextQuestion.getSequenceNumber(),
                        question.getTopic(),
                        question.getQuestionText(),
                        question.getDifficulty()
                );

        response.setNextQuestion(questionResponse);
        response.setMessage("Next question retrieved successfully");

        return ResponseEntity.ok(response);
    }

    // Get all questions assigned to an interview
    @GetMapping("/{interviewId}/questions")
    public ResponseEntity<?> getInterviewQuestions(
            @PathVariable Long interviewId,
            @AuthenticationPrincipal String email) {

        MockInterview interview = mockInterviewRepository
                .findById(interviewId)
                .orElse(null);

        if (interview == null ||
                !email.equals(interview.getUserEmail())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Interview not found"));
        }

        List<MockInterviewQuestion> assignedQuestions =
                mockQuestionRepository
                .findAllByMockInterviewIdOrderBySequenceNumber(interviewId);

        List<MockInterviewQuestionResponse> response =
                new ArrayList<>();

        for (MockInterviewQuestion assigned : assignedQuestions) {

            Question question = questionRepository
                    .findById(assigned.getQuestionId())
                    .orElse(null);

            if (question != null) {
                response.add(new MockInterviewQuestionResponse(
                        question.getId(),
                        assigned.getRoundType(),
                        assigned.getSequenceNumber(),
                        question.getTopic(),
                        question.getQuestionText(),
                        question.getDifficulty()
                ));
            }
        }

        return ResponseEntity.ok(response);
    }

    // Get interview progress
    @GetMapping("/{interviewId}/progress")
    public ResponseEntity<?> getInterviewProgress(
            @PathVariable Long interviewId,
            @AuthenticationPrincipal String email) {

        MockInterview interview = mockInterviewRepository
                .findById(interviewId)
                .orElse(null);

        if (interview == null ||
                !email.equals(interview.getUserEmail())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Interview not found"));
        }

        int total = interview.getTotalQuestions() == null
                ? 0 : interview.getTotalQuestions();

        int answered = 0;

        List<MockInterviewQuestion> assignedQuestions =
                mockQuestionRepository
                .findAllByMockInterviewIdOrderBySequenceNumber(interviewId);

        for (MockInterviewQuestion q : assignedQuestions) {
            if (answerRepository.existsByMockInterviewIdAndQuestionId(
                    interviewId, q.getQuestionId())) {
                answered++;
            }
        }

        interview.setAnsweredQuestions(answered);

        int remaining = Math.max(0, total - answered);

        double percentage = total == 0
                ? 0.0
                : (answered * 100.0) / total;

        Map<String, Object> response = new HashMap<>();

        response.put("interviewId", interviewId);
        response.put("totalQuestions", total);
        response.put("answeredQuestions", answered);
        response.put("remainingQuestions", remaining);
        response.put("completionPercentage", percentage);
        response.put("status", interview.getStatus());

        mockInterviewRepository.save(interview);

        return ResponseEntity.ok(response);
    }

    // Finish mock interview
    @PostMapping("/{interviewId}/complete")
    public ResponseEntity<?> completeMockInterview(
            @PathVariable Long interviewId,
            @AuthenticationPrincipal String email) {

        MockInterview interview = mockInterviewRepository
                .findById(interviewId)
                .orElse(null);

        if (interview == null ||
                !email.equals(interview.getUserEmail())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Interview not found"));
        }

        List<MockInterviewQuestion> assignedQuestions =
                mockQuestionRepository
                .findAllByMockInterviewIdOrderBySequenceNumber(interviewId);

        int answered = 0;

        for (MockInterviewQuestion q : assignedQuestions) {
            if (answerRepository.existsByMockInterviewIdAndQuestionId(
                    interviewId, q.getQuestionId())) {
                answered++;
            }
        }

        int total = interview.getTotalQuestions() == null
                ? 0 : interview.getTotalQuestions();

        interview.setAnsweredQuestions(answered);

        if (total == 0 || answered < total) {
            mockInterviewRepository.save(interview);

            return ResponseEntity.badRequest().body(
                    Map.of(
                            "message", "Please answer all questions before completing the interview",
                            "answeredQuestions", answered,
                            "totalQuestions", total
                    )
            );
        }

        interview.setStatus("COMPLETED");
        interview.setCompletedAt(LocalDateTime.now());

        mockInterviewRepository.save(interview);

        return ResponseEntity.ok(
                Map.of(
                        "message", "Mock interview completed successfully",
                        "interviewId", interviewId,
                        "status", interview.getStatus(),
                        "answeredQuestions", answered,
                        "totalQuestions", total
                )
        );
    }
}
