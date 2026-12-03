package com.interviewmate;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(
    name = "mock_interview_evaluations",
    uniqueConstraints = {
        @UniqueConstraint(
            columnNames = {"mock_interview_id", "question_id"}
        )
    }
)
public class MockInterviewEvaluation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long mockInterviewId;

    private String userEmail;

    private Long questionId;

    private Double score;

    private Double correctness;

    private Double completeness;

    private Double relevance;

    private Double clarity;

    @Column(columnDefinition = "TEXT")
    private String feedback;

    @Column(columnDefinition = "TEXT")
    private String missingPoints;

    @Column(columnDefinition = "TEXT")
    private String improvedAnswer;

    private LocalDateTime evaluatedAt;

    public MockInterviewEvaluation() {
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

    public Double getScore() {
        return score;
    }

    public void setScore(Double score) {
        this.score = score;
    }

    public Double getCorrectness() {
        return correctness;
    }

    public void setCorrectness(Double correctness) {
        this.correctness = correctness;
    }

    public Double getCompleteness() {
        return completeness;
    }

    public void setCompleteness(Double completeness) {
        this.completeness = completeness;
    }

    public Double getRelevance() {
        return relevance;
    }

    public void setRelevance(Double relevance) {
        this.relevance = relevance;
    }

    public Double getClarity() {
        return clarity;
    }

    public void setClarity(Double clarity) {
        this.clarity = clarity;
    }

    public String getFeedback() {
        return feedback;
    }

    public void setFeedback(String feedback) {
        this.feedback = feedback;
    }

    public String getMissingPoints() {
        return missingPoints;
    }

    public void setMissingPoints(String missingPoints) {
        this.missingPoints = missingPoints;
    }

    public String getImprovedAnswer() {
        return improvedAnswer;
    }

    public void setImprovedAnswer(String improvedAnswer) {
        this.improvedAnswer = improvedAnswer;
    }

    public LocalDateTime getEvaluatedAt() {
        return evaluatedAt;
    }

    public void setEvaluatedAt(LocalDateTime evaluatedAt) {
        this.evaluatedAt = evaluatedAt;
    }
}