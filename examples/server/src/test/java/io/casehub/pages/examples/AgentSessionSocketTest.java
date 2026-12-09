package io.casehub.pages.examples;

import io.quarkus.test.junit.QuarkusTest;
import io.quarkus.test.common.http.TestHTTPResource;
import org.junit.jupiter.api.Test;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.WebSocket;
import java.util.concurrent.CompletionStage;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import static io.restassured.RestAssured.given;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

@QuarkusTest
class AgentSessionSocketTest {

    @TestHTTPResource("/ws/session/ws-test")
    URI wsUri;

    @Test
    void streamingQueryReturnsTextDeltasAndCompletion() throws Exception {
        given().contentType("application/json")
            .body("{\"system\":\"test\"}")
            .when().post("/api/sessions/ws-test")
            .then().statusCode(200);

        var messages = new CopyOnWriteArrayList<String>();
        var latch = new CountDownLatch(1);

        var wsUriFixed = URI.create(wsUri.toString().replace("http://", "ws://").replace("https://", "wss://"));

        var ws = HttpClient.newHttpClient().newWebSocketBuilder()
            .buildAsync(wsUriFixed, new WebSocket.Listener() {
                private final StringBuilder buffer = new StringBuilder();

                @Override
                public CompletionStage<?> onText(WebSocket webSocket, CharSequence data, boolean last) {
                    buffer.append(data);
                    if (last) {
                        var msg = buffer.toString();
                        buffer.setLength(0);
                        messages.add(msg);
                        if (msg.contains("invocation-complete")) {
                            latch.countDown();
                        }
                    }
                    webSocket.request(1);
                    return null;
                }
            }).join();

        ws.sendText("{\"user\":\"Hello\"}", true).join();
        assertTrue(latch.await(15, TimeUnit.SECONDS), "Should receive invocation-complete");
        ws.sendClose(WebSocket.NORMAL_CLOSURE, "done").join();

        assertFalse(messages.isEmpty(), "Should receive text-delta messages");
        assertTrue(messages.stream().anyMatch(m -> m.contains("text-delta")),
            "Should contain text-delta events");
        assertTrue(messages.getLast().contains("invocation-complete"),
            "Last message should be invocation-complete");
    }
}
