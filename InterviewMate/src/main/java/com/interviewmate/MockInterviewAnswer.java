package com.interviewmate;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(
    name = "mock_interview_answers",
    uniqueConstraints = {
        @UniqueConstraint(
            columnNames = {"mock_interview_id", "question_id"}
        )
    }
)
public class MockInterviewAnswer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long mockInterviewId;

    private String userEmail;

    private Long questionId;

    @Column(columnDefinition = "TEXT")
    private String answerText;

    private LocalDateTime submittedAt;

    public MockInterviewAnswer() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getMockInterviewId() {
        return mockInterviewId;
    }

    public void setMockInterviewId(Long mockInterviewId) {
        this.mockInterviewId = mockInterviewId;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public Long getQuestionId() {
        return questionId;
    }

    public void setQuestionId(Long questionId) {
        this.questionId = questionId;
    }

    public String getAnswerText() {
        return answerText;
    }

    public void setAnswerText(String answerText) {
        this.answerText = answerText;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }
}
