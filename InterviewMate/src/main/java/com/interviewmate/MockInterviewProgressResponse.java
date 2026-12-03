package com.interviewmate;

public class MockInterviewProgressResponse {

    private Long interviewId;
    private Integer totalQuestions;
    private Integer answeredQuestions;
    private Integer remainingQuestions;
    private String status;
    private MockInterviewQuestionResponse nextQuestion;
    private String message;
    private double completionPercentage;

    public MockInterviewProgressResponse() {
    }

    public Long getInterviewId() {
        return interviewId;
    }

    public void setInterviewId(Long interviewId) {
        this.interviewId = interviewId;
    }

    public Integer getTotalQuestions() {
        return totalQuestions;
    }

    public void setTotalQuestions(Integer totalQuestions) {
        this.totalQuestions = totalQuestions;
    }

    public Integer getAnsweredQuestions() {
        return answeredQuestions;
    }

    public void setAnsweredQuestions(Integer answeredQuestions) {
        this.answeredQuestions = answeredQuestions;
    }

    public Integer getRemainingQuestions() {
        return remainingQuestions;
    }

    public void setRemainingQuestions(Integer remainingQuestions) {
        this.remainingQuestions = remainingQuestions;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public MockInterviewQuestionResponse getNextQuestion() {
        return nextQuestion;
    }

    public void setNextQuestion(
            MockInterviewQuestionResponse nextQuestion) {
        this.nextQuestion = nextQuestion;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
    public double getCompletionPercentage() {
        return completionPercentage;
    }

    public void setCompletionPercentage(double completionPercentage) {
        this.completionPercentage = completionPercentage;
    }
}
