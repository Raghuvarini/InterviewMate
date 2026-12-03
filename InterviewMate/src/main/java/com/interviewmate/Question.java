package com.interviewmate;

import jakarta.persistence.*;

@Entity
@Table(name = "questions")
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false)
    private String topic;

    @Column(nullable = false, length = 1000)
    private String questionText;

    @Column(length = 3000)
    private String answer;

    private String difficulty;

    public Question() {
    }

    public Question(String category, String topic,
                    String questionText, String answer,
                    String difficulty) {
        this.category = category;
        this.topic = topic;
        this.questionText = questionText;
        this.answer = answer;
        this.difficulty = difficulty;
    }

    public Long getId() {
        return id;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getTopic() {
        return topic;
    }

    public void setTopic(String topic) {
        this.topic = topic;
    }

    public String getQuestionText() {
        return questionText;
    }

    public void setQuestionText(String questionText) {
        this.questionText = questionText;
    }

    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String answer) {
        this.answer = answer;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }
}
