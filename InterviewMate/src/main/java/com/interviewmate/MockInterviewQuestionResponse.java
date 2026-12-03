package com.interviewmate;

public class MockInterviewQuestionResponse {

    private Long questionId;
    private String roundType;
    private Integer sequenceNumber;
    private String topic;
    private String questionText;
    private String difficulty;

    public MockInterviewQuestionResponse(
            Long questionId,
            String roundType,
            Integer sequenceNumber,
            String topic,
            String questionText,
            String difficulty) {

        this.questionId = questionId;
        this.roundType = roundType;
        this.sequenceNumber = sequenceNumber;
        this.topic = topic;
        this.questionText = questionText;
        this.difficulty = difficulty;
    }

    public Long getQuestionId() {
        return questionId;
    }

    public String getRoundType() {
        return roundType;
    }

    public Integer getSequenceNumber() {
        return sequenceNumber;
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
