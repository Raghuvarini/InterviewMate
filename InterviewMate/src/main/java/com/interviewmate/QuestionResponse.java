package com.interviewmate;

public class QuestionResponse {

    private Long id;
    private String category;
    private String topic;
    private String questionText;
    private String difficulty;

    public QuestionResponse(Long id, String category,
            String topic, String questionText, String difficulty) {

        this.id = id;
        this.category = category;
        this.topic = topic;
        this.questionText = questionText;
        this.difficulty = difficulty;
    }

    public Long getId() {
        return id;
    }

    public String getCategory() {
        return category;
    }

    public String getTopic() {
        return topic;
    }

    public String getQuestionText() {
        return questionText;
    }

    public String getDifficulty() {
        return difficulty;
    }
}
