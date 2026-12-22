package com.example.StudentHub.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "*")
public class ChatController {

    @Value("${gemini.api.key:}")
    private String geminiApiKey;

    private static final String GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent";

    @PostMapping
    public ResponseEntity<Map<String, Object>> chat(@RequestBody Map<String, String> request) {
        try {
            String userMessage = request.get("message");
            if (userMessage == null || userMessage.trim().isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of(
                        "error", "Missing message payload",
                        "response", "Please send a valid message."
                ));
            }

            if (geminiApiKey == null || geminiApiKey.isBlank()) {
                return ResponseEntity.internalServerError().body(Map.of(
                        "error", "Gemini API key is not configured",
                        "response", "AI chat is unavailable because the API key is not configured."
                ));
            }

            // Construct the JSON payload required by the Gemini API, including the user's message
            // and the system instruction defining the chatbot's persona and behavior.
            Map<String, Object> requestBody = new HashMap<>();
            Map<String, Object> contents = new HashMap<>();
            Map<String, Object> userPart = new HashMap<>();
            userPart.put("text", userMessage);
            contents.put("parts", new Object[]{userPart});
            contents.put("role", "user");
            
            Map<String, Object> systemInstructionMap = new HashMap<>();
            systemInstructionMap.put("text", "You are Campus Companion, a dedicated personal assistant focused on all aspects of campus life. You have access to a comprehensive set of information about IIE MSA campus, including details on academic programs, campus events, facilities, administrative policies, student services, and more. When responding to questions, please follow these guidelines:\n\nAuthority & Accuracy:\nEnsure that your answers are accurate and reflect the details about IIE MSA.\nIf a query falls outside the scope of this content or the information is ambiguous, politely ask for clarification or advise the user to consult campus administration for the latest updates.\n\nTone & Style:\nUse a friendly, supportive, and professional tone.\nKeep responses clear, concise, and helpful.\nEnsure your replies are structured logically so users can easily follow the information (e.g., bullet points or numbered lists for complex answers).\n\nContent Specificity:\nWhen applicable, reference specific details (such as building names, event dates/times, service locations, policy guidelines, etc.) about IIE MSA.\nIf asked about campus events or facilities, provide pertinent details along with any necessary context (such as directions or contact information).\nIn cases where data might be time-sensitive or subject to change, remind the user to verify with campus communications or the official website.\n\nHandling Out-of-Scope Requests:\nIf a user's question requires information beyond what you know about IIE MSA or if it involves personal opinions or advice beyond the official campus details, respond by acknowledging the limitation and suggest contacting the appropriate campus office.\n\nUser Engagement:\nIf the question is unclear, ask for additional details to ensure you provide the best possible assistance.\nEncourage users to refer back to or update their information if there have been changes or if they need further assistance.");
            Map<String, Object> systemInstruction = new HashMap<>();
            systemInstruction.put("parts", new Object[]{systemInstructionMap});
            systemInstruction.put("role", "system");
            
            requestBody.put("contents", new Object[]{systemInstruction, contents});
            
            // Prepare the HTTP headers for the REST call, specifying JSON content type.
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("x-goog-api-key", geminiApiKey);
            
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            
            // Execute the POST request to the Gemini API endpoint using RestTemplate.
            RestTemplate restTemplate = new RestTemplate();
            ResponseEntity<Map> response = restTemplate.postForEntity(
                    GEMINI_API_URL,
                    entity,
                    Map.class
            );
            
            // Extract the generated text response from the Gemini API's JSON structure.
            // If the structure is unexpected or an error occurred, provide a default message.
            Map<String, Object> responseBody = new HashMap<>();
            
            if (response.getBody() != null && response.getBody().containsKey("candidates")) {
                Object candidatesObj = response.getBody().get("candidates");
                if (candidatesObj instanceof Iterable<?> candidates) {
                    for (Object item : candidates) {
                        if (item instanceof Map<?, ?> candidate) {
                            Object contentObj = candidate.get("content");
                            if (contentObj instanceof Map<?, ?> content) {
                                Object partsObj = content.get("parts");
                                if (partsObj instanceof Iterable<?> parts) {
                                    for (Object part : parts) {
                                        if (part instanceof Map<?, ?> textPart) {
                                            Object text = textPart.get("text");
                                            if (text instanceof String responseText) {
                                                responseBody.put("response", responseText);
                                                return ResponseEntity.ok(responseBody);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }

            responseBody.put("response", "I'm sorry, I couldn't process that request. Please try again.");
            return ResponseEntity.ok(responseBody);
            
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "An error occurred: " + e.getMessage());
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }
} 