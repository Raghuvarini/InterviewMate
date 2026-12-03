package com.interviewmate;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface MockInterviewQuestionRepository
        extends JpaRepository<MockInterviewQuestion, Long> {

    List<MockInterviewQuestion> findAllByMockInterviewIdOrderBySequenceNumber(
            Long mockInterviewId);
}
