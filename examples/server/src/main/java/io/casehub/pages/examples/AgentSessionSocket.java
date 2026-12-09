package io.casehub.pages.examples;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.quarkus.websockets.next.OnOpen;
import io.quarkus.websockets.next.OnTextMessage;
import io.quarkus.websockets.next.WebSocket;
import io.quarkus.websockets.next.WebSocketConnection;
import jakarta.inject.Inject;

@WebSocket(path = "/ws/session/{name}")
public class AgentSessionSocket {

    @Inject DemoSessionManager sessionManager;

    private static final ObjectMapper MAPPER = new ObjectMapper();
    private static final int WORD_DELAY_MS = 30;

    @OnOpen
    public void onOpen(WebSocketConnection connection) {
        var name = connection.pathParam("name");
        if (!sessionManager.has(name)) {
            connection.sendTextAndAwait("{\"kind\":\"error\",\"message\":\"Session not found: " + name + "\"}");
        }
    }

    @OnTextMessage
    public void onMessage(WebSocketConnection connection, String message) {
        var name = connection.pathParam("name");
        String response = sessionManager.query(name);
        if (response == null) {
            connection.sendTextAndAwait("{\"kind\":\"error\",\"message\":\"Session not found\"}");
            return;
        }

        long startTime = System.currentTimeMillis();
        String[] words = response.split("\\s+");
        int outputTokens = 0;
        for (String word : words) {
            if (word.isBlank()) continue;
            try {
                String delta = MAPPER.writeValueAsString(
                    java.util.Map.of("kind", "text-delta", "text", word + " "));
                connection.sendTextAndAwait(delta);
                outputTokens++;
                Thread.sleep(WORD_DELAY_MS);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                return;
            } catch (Exception e) {
                return;
            }
        }

        long durationMs = System.currentTimeMillis() - startTime;
        try {
            JsonNode userNode = MAPPER.readTree(message);
            String userText = userNode.has("user") ? userNode.get("user").asText() : "";
            int inputTokens = userText.split("\\s+").length;

            String completion = MAPPER.writeValueAsString(java.util.Map.of(
                "kind", "invocation-complete",
                "inputTokens", inputTokens,
                "outputTokens", outputTokens,
                "durationMs", durationMs
            ));
            connection.sendTextAndAwait(completion);
        } catch (Exception e) {
            // best-effort completion event
        }
    }
}
