
package com.interviewmate;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(
    name = "interview_answers",
    uniqueConstraints = @UniqueConstraint(
        columnNames = {"user_email", "question_id"}
    )
)
public class InterviewAnswer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail;

    @Column(name = "question_id", nullable = false)
    private Long questionId;

    @Column(
        name = "answer_text",
        nullable = false,
        length = 5000
    )
    private String answerText;

    private LocalDateTime submittedAt;

    public InterviewAnswer() {
    }

    public InterviewAnswer(
            String userEmail,
            Long questionId,
            String answerText) {

        this.userEmail = userEmail;
        this.questionId = questionId;
        this.answerText = answerText;
        this.submittedAt = LocalDateTime.now();
    }

    // Getters

    public Long getId() {
        return id;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public Long getQuestionId() {
        return questionId;
    }

    public String getAnswerText() {
        return answerText;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    // Setters

    public void setAnswerText(String answerText) {
        this.answerText = answerText;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }
}
