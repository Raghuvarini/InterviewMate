package com.interviewmate;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class MockInterviewQuestionService {

    private final QuestionRepository questionRepository;
    private final MockInterviewQuestionRepository mockQuestionRepository;

    public MockInterviewQuestionService(
            QuestionRepository questionRepository,
            MockInterviewQuestionRepository mockQuestionRepository) {

        this.questionRepository = questionRepository;
        this.mockQuestionRepository = mockQuestionRepository;
    }

    public List<MockInterviewQuestion> assignQuestions(
            Long mockInterviewId, String difficulty) {

        List<MockInterviewQuestion> assignedQuestions =
                new ArrayList<>();

        String[] categories = {"TECHNICAL", "HR", "CODING"};
        int sequence = 1;

        for (String category : categories) {

            List<Question> questions =
                    questionRepository.findAllByCategoryAndDifficulty(
                            category, difficulty);

            for (Question question : questions) {

                MockInterviewQuestion mockQuestion =
                        new MockInterviewQuestion();

                mockQuestion.setMockInterviewId(mockInterviewId);
                mockQuestion.setQuestionId(question.getId());
                mockQuestion.setRoundType(category);
                mockQuestion.setSequenceNumber(sequence++);

                assignedQuestions.add(mockQuestion);
            }
        }

        return mockQuestionRepository.saveAll(assignedQuestions);
    }

    // Keeps the existing controller call working temporarily
    public List<MockInterviewQuestion> assignQuestions(
            Long mockInterviewId) {
        return assignQuestions(mockInterviewId, "EASY");
    }
}
