package com.interviewmate;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuestionRepository
        extends JpaRepository<Question, Long> {

	List<Question> findAllByCategory(String category);

    List<Question> findByCategoryIgnoreCaseAndTopicIgnoreCase(
            String category, String topic);

    boolean existsByCategoryIgnoreCaseAndTopicIgnoreCaseAndQuestionTextIgnoreCase(
            String category, String topic, String questionText);
    List<Question> findAllByCategoryAndDifficulty(
            String category, String difficulty);
}
