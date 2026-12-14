package io.casehub.pages.examples;

import io.quarkus.test.junit.QuarkusTest;
import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.*;

@QuarkusTest
class ConnectionResourceTest {

    @Test
    void listProvidersReturnsSlack() {
        given()
            .when().get("/connections/list-providers")
            .then()
                .statusCode(200)
                .body("providers", hasSize(greaterThanOrEqualTo(1)))
                .body("providers[0].providerId", is("slack"))
                .body("providers[0].type", is("oauth"))
                .body("providers[0].scopes", notNullValue());
    }

    @Test
    void listConnectionsIncludesDisconnectedProviders() {
        given()
            .when().get("/connections/list-connections")
            .then()
                .statusCode(200)
                .body("connections", hasSize(greaterThanOrEqualTo(1)))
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
    void listProvidersHasLowercaseType() {
        given()
            .when().get("/connections/list-providers")
            .then()
                .statusCode(200)
                .body("providers[0].type", is("oauth"));
    }
}
