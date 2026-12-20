package io.casehub.pages.examples;

import io.quarkus.test.junit.QuarkusTest;
import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.*;

@QuarkusTest
class ConnectionResourceTest {

    @Test
    void listProvidersReturnsAllDiscovered() {
        given()
            .when().get("/connections/list-providers")
            .then()
                .statusCode(200)
                .body("providers", hasSize(4))
                .body("providers.providerId", hasItems("slack", "google", "github", "discord"))
                .body("providers.find { it.providerId == 'slack' }.type", is("oauth"))
                .body("providers.find { it.providerId == 'slack' }.configured", is(true));
    }

    @Test
    void listConnectionsIncludesAllProviders() {
        given()
            .when().get("/connections/list-connections")
            .then()
                .statusCode(200)
                .body("connections", hasSize(4))
                .body("connections.provider", hasItems("slack", "google", "github", "discord"))
                .body("connections.find { it.provider == 'slack' }.status", is("DISCONNECTED"));
    }

    @Test
    void disconnectReturns200WithJsonBody() {
        given()
            .contentType("application/json")
            .header("Origin", "http://localhost:8082")
            .when().post("/connections/disconnect/slack")
            .then()
                .statusCode(200)
                .contentType("application/json")
                .header("Access-Control-Allow-Origin", "http://localhost:8082");
    }

    @Test
    void disconnectByNameReturns200() {
        given()
                .contentType("application/json")
                .when().post("/connections/disconnect/slack/default")
                .then()
                .statusCode(200)
                .contentType("application/json");
    }


    @Test
    void configureProviderMakesItActive() {
        given()
            .contentType("application/json")
            .body("{\"clientId\":\"test-id\",\"clientSecret\":\"test-secret\"}")
            .when().post("/connections/configure/discord")
            .then()
                .statusCode(200)
                .body("configured", is(true));

        given()
            .when().get("/connections/list-providers")
            .then()
                .body("providers.find { it.providerId == 'discord' }.configured", is(true));
    }
}
