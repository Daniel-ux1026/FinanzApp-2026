package com.financeapp.service;

import com.financeapp.dto.ChatRequestDTO;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.model:gemini-2.5-flash}")
    private String model;

    private final WebClient webClient;

    public GeminiService(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder.baseUrl("https://generativelanguage.googleapis.com/v1beta/models/").build();
    }

    public String chat(ChatRequestDTO request) {
        String userMessage = request.getMessage();
        String nombre = request.getNombreUsuario() != null && !request.getNombreUsuario().isBlank()
                ? request.getNombreUsuario() : "el usuario";
        BigDecimal ingreso = request.getIngresoSemanal() != null
                ? request.getIngresoSemanal() : new BigDecimal("200.00");
        BigDecimal ahorro = request.getMontoAhorroSemanal() != null
                ? request.getMontoAhorroSemanal() : new BigDecimal("40.00");
        String tarjeta = request.getTarjetaPreferida() != null && !request.getTarjetaPreferida().isBlank()
                ? request.getTarjetaPreferida() : "BCP";
        int cierre = request.getDiaCierre() != null ? request.getDiaCierre() : 20;
        int pago = request.getDiaPago() != null ? request.getDiaPago() : 10;

        if (apiKey == null || apiKey.isBlank() || apiKey.contains("YOUR_GEMINI_API_KEY")) {
            return "Configura tu variable de entorno GEMINI_API_KEY para activar respuestas en la nube con Gemini (error de conexión).";
        }

        String systemInstruction = String.format(
                "Eres un asesor financiero personal experto y amigable en Perú. Estás asesorando a %s, " +
                "cuyo ingreso semanal configurado es S/ %.2f (aprox. S/ %.2f al mes) y su meta de ahorro semanal es S/ %.2f. " +
                "Su tarjeta o billetera principal es %s (día de cierre %d, día límite de pago %d). " +
                "Responde en español de forma clara, motivadora y práctica para ayudarle a mantener cero deudas, aprovechar cashback y cumplir su meta de ahorro.",
                nombre, ingreso, ingreso.multiply(BigDecimal.valueOf(4)), ahorro, tarjeta, cierre, pago
        );

        Map<String, Object> requestBody = Map.of(
                "system_instruction", Map.of(
                        "parts", List.of(Map.of("text", systemInstruction))
                ),
                "contents", List.of(
                        Map.of("parts", List.of(Map.of("text", userMessage)))
                )
        );

        try {
            Map response = webClient.post()
                    .uri(uriBuilder -> uriBuilder
                            .path(model + ":generateContent")
                            .queryParam("key", apiKey)
                            .build())
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block();

            if (response != null && response.containsKey("candidates")) {
                List<Map<String, Object>> candidates = (List<Map<String, Object>>) response.get("candidates");
                if (!candidates.isEmpty()) {
                    Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
                    List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
                    if (!parts.isEmpty()) {
                        return (String) parts.get(0).get("text");
                    }
                }
            }
            return "Lo siento, no pude procesar tu solicitud en este momento.";
        } catch (WebClientResponseException e) {
            System.err.println("Gemini API Error: " + e.getStatusCode().value() + " - " + e.getResponseBodyAsString());
            if (e.getStatusCode().value() == 503) {
                return "Los servidores de Gemini están experimentando alta demanda (Error 503). Por favor, intenta nuevamente en unos minutos.";
            } else if (e.getStatusCode().value() == 429) {
                return "Se ha excedido el límite de cuota de tu API Key de Gemini (Error 429). Verifica tu plan en Google AI Studio.";
            }
            return "Ocurrió un error de conexión con Gemini (" + e.getStatusCode().value() + ").";
        } catch (Exception e) {
            e.printStackTrace();
            return "Ocurrió un error de conexión inesperado al comunicarse con el asesor financiero.";
        }
    }
}
