package com.interviewmate;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.core.type.TypeReference;

@Service
public class GroqService {

    @Value("${groq.api.key:${GROQ_API_KEY:}}")
    private String apiKey;

    @Value("${groq.api.url:https://api.groq.com/openai/v1/chat/completions}")
    private String apiUrl;

    @Value("${groq.api.model:openai/gpt-oss-20b}")
    private String model;

    private final RestClient restClient = RestClient.create();

    private final ObjectMapper objectMapper = new ObjectMapper();

    public Map<String, Object> evaluateAnswer(
            String question,
            String expectedAnswer,
            String candidateAnswer) {

        String prompt = """
                Evaluate this interview candidate's answer.

                Interview Question: %s
                Expected Answer: %s
                Candidate Answer: %s

                Evaluate based on:
                1. Correctness
                2. Completeness
                3. Relevance
                4. Clarity

                Return ONLY valid JSON.
                Do not use markdown code fences.

IMPORTANT:
- score, correctness, completeness, relevance and clarity
  MUST be numeric values between 0 and 10.
- Never put explanations or sentences in numeric fields.
- feedback must be a text string.
- missingPoints must be a JSON array of strings.
- improvedAnswer must be a text string.
- Return all required fields even if the candidate answer is incorrect.

                Include these fields:
                score (out of 10),
                correctness,
                completeness,
                relevance,
                clarity,
                feedback,
                missingPoints,
                improvedAnswer.

                Be fair and beginner-friendly.
                """.formatted(
                question,
                expectedAnswer,
                candidateAnswer
        );

        Map<String, Object> requestBody = Map.of(
                "model", model,
                "messages", List.of(
                        Map.of(
                                "role", "system",
                                "content", "You are an experienced technical interviewer."
                        ),
                        Map.of(
                                "role", "user",
                                "content", prompt
                        )
                ),
                "temperature", 0.2,
                "response_format", Map.of("type", "json_object")
        );

        try {
            String rawResponse = restClient.post()
                    .uri(apiUrl)
                    .contentType(MediaType.APPLICATION_JSON)
                    .header("Authorization", "Bearer " + apiKey)
                    .body(requestBody)
                    .retrieve()
                    .body(String.class);

            if (rawResponse == null || rawResponse.isBlank()) {
                throw new RuntimeException("No response received from Groq API");
            }

            // Read the complete Groq response
            JsonNode outerResponse = objectMapper.readTree(rawResponse);

            // Extract AI-generated content
            String evaluationText = outerResponse
                    .path("choices")
                    .get(0)
                    .path("message")
                    .path("content")
                    .asText();

            // Remove markdown code fences if AI returns them
            evaluationText = evaluationText.trim();

            if (evaluationText.startsWith("```")) {
                int firstNewLine = evaluationText.indexOf('\n');
                int lastFence = evaluationText.lastIndexOf("```");

                if (firstNewLine >= 0 && lastFence > firstNewLine) {
                    evaluationText = evaluationText
                            .substring(firstNewLine + 1, lastFence)
                            .trim();
                }
            }

            // Convert evaluation text into JSON
            return objectMapper.readValue(
                    evaluationText,
                    new TypeReference<Map<String, Object>>() {}
            );

        } catch (Exception e) {
            throw new RuntimeException(
                    "AI evaluation failed: " + e.getMessage(), e);
        }
    }
}
