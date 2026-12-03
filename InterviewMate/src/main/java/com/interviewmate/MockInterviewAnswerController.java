package com.interviewmate;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/mock-interviews")
public class MockInterviewAnswerController {

    private final MockInterviewRepository mockInterviewRepository;
    private final MockInterviewQuestionRepository mockQuestionRepository;
    private final MockInterviewAnswerRepository answerRepository;

    public MockInterviewAnswerController(
            MockInterviewRepository mockInterviewRepository,
            MockInterviewQuestionRepository mockQuestionRepository,
            MockInterviewAnswerRepository answerRepository) {

        this.mockInterviewRepository = mockInterviewRepository;
        this.mockQuestionRepository = mockQuestionRepository;
        this.answerRepository = answerRepository;
    }

    @PostMapping("/{interviewId}/submit-answer")
    public ResponseEntity<?> submitAnswer(
            @PathVariable Long interviewId,
            @RequestBody AnswerSubmitRequest request,
            @AuthenticationPrincipal String email) {

        MockInterview interview = mockInterviewRepository
                .findById(interviewId)
                .orElse(null);

        if (interview == null || !interview.getUserEmail().equals(email)) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Interview not found"));
        }

        if (!"IN_PROGRESS".equals(interview.getStatus())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Interview is not in progress"));
        }

        if (request.getQuestionId() == null
                || request.getAnswerText() == null
                || request.getAnswerText().isBlank()) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Question ID and answer are required"));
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

        if (nextQuestion == null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "All questions are already answered"));
        }

        if (!nextQuestion.getQuestionId().equals(request.getQuestionId())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Please answer questions in sequence"));
        }

        MockInterviewAnswer answer = new MockInterviewAnswer();
        answer.setMockInterviewId(interviewId);
        answer.setUserEmail(email);
        answer.setQuestionId(request.getQuestionId());
        answer.setAnswerText(request.getAnswerText());
        answer.setSubmittedAt(LocalDateTime.now());

        answerRepository.save(answer);

        interview.setAnsweredQuestions(interview.getAnsweredQuestions() + 1);

        if (interview.getAnsweredQuestions() >= interview.getTotalQuestions()) {
            interview.setStatus("COMPLETED");
            interview.setCompletedAt(LocalDateTime.now());
        }

        mockInterviewRepository.save(interview);

        return ResponseEntity.ok(Map.of(
                "message", "Answer submitted successfully",
                "answeredQuestions", interview.getAnsweredQuestions(),
                "totalQuestions", interview.getTotalQuestions(),
                "status", interview.getStatus()
        ));
    }
}
