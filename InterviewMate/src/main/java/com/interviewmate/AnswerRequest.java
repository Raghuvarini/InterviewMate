package com.interviewmate;

import jakarta.validation.constraints.NotBlank;

public class AnswerRequest {

    @NotBlank(message = "Answer cannot be empty")
    private String answerText;

    public AnswerRequest() {
    }

    public String getAnswerText() {
        return answerText;
    }

    public void setAnswerText(String answerText) {
        this.answerText = answerText;
    }
}
