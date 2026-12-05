
package com.interviewmate;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Comparator;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.springframework.security.core.annotation.AuthenticationPrincipal;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    private final QuestionRepository questionRepository;
    private final InterviewAnswerRepository answerRepository;

    public QuestionController(
            QuestionRepository questionRepository,
            InterviewAnswerRepository answerRepository) {

        this.questionRepository = questionRepository;
        this.answerRepository = answerRepository;
    }

    // 1. Add a question and prevent duplicates

    @PostMapping
    public ResponseEntity<?> addQuestion(
            @RequestBody Question question) {

        boolean exists = questionRepository
                .existsByCategoryIgnoreCaseAndTopicIgnoreCaseAndQuestionTextIgnoreCase(
                        question.getCategory(),
                        question.getTopic(),
                        question.getQuestionText()
                );

        if (exists) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body("This question already exists!");
        }

        Question savedQuestion = questionRepository.save(question);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedQuestion);
    }

    // 2. Get all questions

    @GetMapping
    public ResponseEntity<List<QuestionResponse>> getAllQuestions() {

        List<QuestionResponse> questions =
                questionRepository.findAll()
                .stream()
                .map(q -> new QuestionResponse(
                        q.getId(),
                        q.getCategory(),
                        q.getTopic(),
                        q.getQuestionText(),
                        q.getDifficulty()))
                .toList();

        return ResponseEntity.ok(questions);
    }

    // 3. Get questions by category

    @GetMapping("/category/{category}")
    public ResponseEntity<List<QuestionResponse>> getByCategory(
            @PathVariable String category) {

        List<QuestionResponse> questions =
                questionRepository.findAllByCategory(category)
                .stream()
                .map(q -> new QuestionResponse(
                        q.getId(),
                        q.getCategory(),
                        q.getTopic(),
                        q.getQuestionText(),
                        q.getDifficulty()))
                .toList();

        return ResponseEntity.ok(questions);
    }

    // 4. Get questions by category and difficulty

    @GetMapping("/category/{category}/difficulty/{difficulty}")
    public ResponseEntity<List<QuestionResponse>> getByCategoryAndDifficulty(
            @PathVariable String category,
            @PathVariable String difficulty) {

        List<QuestionResponse> questions =
                questionRepository.findAllByCategoryAndDifficulty(
                        category, difficulty)
                .stream()
                .map(q -> new QuestionResponse(
                        q.getId(),
                        q.getCategory(),
                        q.getTopic(),
                        q.getQuestionText(),
                        q.getDifficulty()))
                .toList();

        return ResponseEntity.ok(questions);
    }

    // 5. Get questions by category and topic

    @GetMapping("/category/{category}/topic/{topic}")
    public ResponseEntity<List<QuestionResponse>> getByCategoryAndTopic(
            @PathVariable String category,
            @PathVariable String topic) {

        List<QuestionResponse> questions =
                questionRepository
                .findByCategoryIgnoreCaseAndTopicIgnoreCase(
                        category, topic)
                .stream()
                .map(q -> new QuestionResponse(
                        q.getId(),
                        q.getCategory(),
                        q.getTopic(),
                        q.getQuestionText(),
                        q.getDifficulty()))
                .toList();

        return ResponseEntity.ok(questions);
    }

    // 6. Submit or update candidate answer

    @PostMapping("/{questionId}/answer")
    public ResponseEntity<String> submitAnswer(
            @PathVariable Long questionId,
            @Valid @RequestBody AnswerRequest request,
            @AuthenticationPrincipal String email) {

        Question question = questionRepository.findById(questionId)
                .orElse(null);

        if (question == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Question not found");
        }

        InterviewAnswer existingAnswer =
                answerRepository.findByUserEmailAndQuestionId(
                        email, questionId).orElse(null);

        if (existingAnswer != null) {

            existingAnswer.setAnswerText(request.getAnswerText());
            existingAnswer.setSubmittedAt(LocalDateTime.now());

            answerRepository.save(existingAnswer);

            return ResponseEntity.ok("Answer updated successfully");
        }

        List<Question> questions =
                questionRepository
                .findByCategoryIgnoreCaseAndTopicIgnoreCase(
                        question.getCategory(),
                        question.getTopic());

        questions.sort(Comparator.comparing(Question::getId));

        for (Question previousQuestion : questions) {

            if (previousQuestion.getId().equals(questionId)) {
                break;
            }

            boolean previousSubmitted =
                    answerRepository.existsByUserEmailAndQuestionId(
                            email, previousQuestion.getId());

            if (!previousSubmitted) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body("Please answer question ID "
                                + previousQuestion.getId()
                                + " first");
            }
        }

        InterviewAnswer answer = new InterviewAnswer(
                email,
                questionId,
                request.getAnswerText()
        );

        answerRepository.save(answer);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body("Answer submitted successfully");
    }

    // 7. Get next unanswered question

    @GetMapping("/next")
    public ResponseEntity<?> getNextQuestion(
            @RequestParam String category,
            @RequestParam String topic,
            @AuthenticationPrincipal String email) {

        List<Question> questions =
                questionRepository
                .findByCategoryIgnoreCaseAndTopicIgnoreCase(
                        category, topic);

        if (questions.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("No questions found for this topic");
        }

        questions.sort(Comparator.comparing(Question::getId));

        for (Question question : questions) {

            boolean submitted =
                    answerRepository.existsByUserEmailAndQuestionId(
                            email, question.getId());

            if (!submitted) {

                QuestionResponse response =
                        new QuestionResponse(
                                question.getId(),
                                question.getCategory(),
                                question.getTopic(),
                                question.getQuestionText(),
                                question.getDifficulty()
                        );

                return ResponseEntity.ok(response);
            }
        }

        return ResponseEntity.ok(
                "Congratulations! You completed all questions.");
    }

    // 8. Get candidate interview progress

    @GetMapping("/progress")
    public ResponseEntity<?> getProgress(
            @RequestParam String category,
            @RequestParam(required = false) String topic,
            @RequestParam(required = false) String difficulty,
            @AuthenticationPrincipal String email) {

        List<Question> questions;

        if (topic != null && !topic.isBlank()) {
            questions =
                    questionRepository
                    .findByCategoryIgnoreCaseAndTopicIgnoreCase(
                            category, topic);
        } else {
            questions = questionRepository.findAllByCategory(category);
        }

        if (difficulty != null && !difficulty.isBlank()) {
            questions = questions.stream()
                    .filter(q -> q.getDifficulty() != null
                            && q.getDifficulty().equalsIgnoreCase(difficulty))
                    .toList();
        }

        if (questions.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("No questions found for this category and difficulty");
        }

        int totalQuestions = questions.size();
        int answeredQuestions = 0;

        for (Question question : questions) {

            boolean submitted =
                    answerRepository.existsByUserEmailAndQuestionId(
                            email, question.getId());

            if (submitted) {
                answeredQuestions++;
            }
        }

        int remainingQuestions = totalQuestions - answeredQuestions;

        double percentage =
                (answeredQuestions * 100.0) / totalQuestions;

        return ResponseEntity.ok(
                Map.of(
                        "category", category,
                        "difficulty", difficulty == null ? "All" : difficulty,
                        "totalQuestions", totalQuestions,
                        "answeredQuestions", answeredQuestions,
                        "remainingQuestions", remainingQuestions,
                        "completionPercentage", percentage
                )
        );
    }

    // 9. Get total submitted answer count

    @GetMapping("/count")
    public ResponseEntity<?> getSubmittedAnswerCount(
            @AuthenticationPrincipal String email) {

        long count = answerRepository.countByUserEmail(email);

        return ResponseEntity.ok(
                Map.of("questionsPractised", count)
        );
    }
}
