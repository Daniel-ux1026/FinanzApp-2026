package com.financeapp.controller;

import com.financeapp.dto.ChatRequestDTO;
import com.financeapp.dto.ChatResponseDTO;
import com.financeapp.service.GeminiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
public class ChatbotController {

    @Autowired
    private GeminiService geminiService;

    @PostMapping
    public ResponseEntity<ChatResponseDTO> chat(@RequestBody ChatRequestDTO request) {
        String response = geminiService.chat(request);
        return ResponseEntity.ok(new ChatResponseDTO(response));
    }
}
