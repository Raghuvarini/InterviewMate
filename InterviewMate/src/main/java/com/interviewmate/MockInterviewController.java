package com.interviewmate;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/mock-interviews")
public class MockInterviewController {

    private final MockInterviewRepository mockInterviewRepository;
    private final MockInterviewQuestionService mockQuestionService;

    public MockInterviewController(
            MockInterviewRepository mockInterviewRepository,
            MockInterviewQuestionService mockQuestionService) {

        this.mockInterviewRepository = mockInterviewRepository;
        this.mockQuestionService = mockQuestionService;
    }

    @PostMapping("/start")
    public ResponseEntity<?> startMockInterview(
            @RequestBody Map<String, String> request,
            @AuthenticationPrincipal String email) {

        String jobRole = request.get("jobRole");

        if (jobRole == null || jobRole.isBlank()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Job role is required"));
        }

        MockInterview interview = new MockInterview();
        interview.setUserEmail(email);
        interview.setJobRole(jobRole);
        interview.setStatus("IN_PROGRESS");
        interview.setTotalQuestions(0);
        interview.setAnsweredQuestions(0);
        interview.setStartedAt(LocalDateTime.now());

        MockInterview savedInterview =
                mockInterviewRepository.save(interview);

        List<MockInterviewQuestion> assignedQuestions =
                mockQuestionService.assignQuestions(savedInterview.getId());

        savedInterview.setTotalQuestions(assignedQuestions.size());
        savedInterview = mockInterviewRepository.save(savedInterview);

        return ResponseEntity.ok(savedInterview);
    }

    @GetMapping("/history")
    public ResponseEntity<?> getInterviewHistory(
            @AuthenticationPrincipal String email) {

        List<MockInterview> history =
                mockInterviewRepository
                .findAllByUserEmailOrderByStartedAtDesc(email);

        return ResponseEntity.ok(history);
    }

    // Get completed mock interview count for logged-in user
    @GetMapping("/count")
    public ResponseEntity<?> getMockInterviewCount(
            @AuthenticationPrincipal String email) {

        long count =
                mockInterviewRepository
                .countByUserEmailAndStatus(email, "COMPLETED");

        return ResponseEntity.ok(
                Map.of("mockInterviewCount", count)
        );
    }
}
