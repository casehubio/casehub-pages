package io.casehub.pages.examples;

import io.quarkus.test.junit.QuarkusTest;
import org.junit.jupiter.api.Test;
import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.is;

@QuarkusTest
class AgentSessionResourceTest {

    @Test
    void openSessionReturnsSessionName() {
        given().contentType("application/json")
            .body("{\"system\":\"You are helpful.\",\"model\":\"demo\"}")
            .when().post("/api/sessions/test-session")
            .then().statusCode(200)
            .body("session", is("test-session"));
    }

    @Test
    void clearSessionReturnsCleared() {
        given().contentType("application/json")
            .body("{\"system\":\"You are helpful.\"}")
            .when().post("/api/sessions/clear-test");
        given().when().post("/api/sessions/clear-test/clear")
            .then().statusCode(200)
            .body("session", is("clear-test"))
            .body("cleared", is(true));
    }

    @Test
    void closeSessionReturnsClosed() {
        given().contentType("application/json")
            .body("{\"system\":\"You are helpful.\"}")
            .when().post("/api/sessions/close-test");
        given().when().delete("/api/sessions/close-test")
            .then().statusCode(200)
            .body("session", is("close-test"))
            .body("closed", is(true));
    }

    @Test
    void clearNonexistentSessionReturns404() {
        given().when().post("/api/sessions/nonexistent/clear")
            .then().statusCode(404);
    }

    @Test
    void closeNonexistentSessionReturns404() {
        given().when().delete("/api/sessions/nonexistent")
            .then().statusCode(404);
    }
}
