package io.casehub.pages.examples;

import io.quarkus.test.junit.QuarkusTest;
import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.*;

@QuarkusTest
class SocialAuthResourceTest {

    @Test
    void authorizeReturnsAuthorizationUrlAndState() {
        given()
            .header("Origin", "http://localhost:8082")
            .when().get("/social-auth/authorize/slack")
            .then()
                .statusCode(200)
                .body("authorizationUrl", containsString("slack.com"))
                .body("authorizationUrl", containsString("user_scope="))
                .body("authorizationUrl", containsString("identity.basic"))
                .body("state", notNullValue());
    }

    @Test
    void authorizeRedirectUriMatchesConfig() {
        given()
            .when().get("/social-auth/authorize/slack")
            .then()
                .statusCode(200)
                .body("authorizationUrl", containsString("redirect_uri="));
    }

    @Test
    void callbackWithInvalidStateReturnsError() {
        given()
            .contentType("application/json")
            .header("Origin", "http://localhost:8082")
            .body("{\"provider\":\"slack\",\"code\":\"fake\",\"state\":\"nonexistent\"}")
            .when().post("/social-auth/callback")
            .then()
                .statusCode(502)
                .header("Access-Control-Allow-Origin", "http://localhost:8082")
                .body("error", containsString("Challenge not found"));
    }

    @Test
    void callbackWithValidStateCallsSlackTokenEndpoint() {
        var state = given()
            .when().get("/social-auth/authorize/slack")
            .then()
                .statusCode(200)
            .extract().path("state").toString();

        // Callback with real state but fake code — Slack rejects the code,
        // but the challenge lookup succeeds (error is from token exchange).
        given()
            .contentType("application/json")
            .body("{\"provider\":\"slack\",\"code\":\"fake-code\",\"state\":\"" + state + "\"}")
            .when().post("/social-auth/callback")
            .then()
                .statusCode(502)
                .body("error", not(containsString("Challenge not found")));
    }

    @Test
    void unknownProviderReturns404() {
        given()
            .when().get("/social-auth/authorize/nonexistent")
            .then()
                .statusCode(anyOf(is(400), is(404)));
    }

    @Test
    void corsHeadersOnPreflight() {
        given()
            .header("Origin", "http://localhost:8082")
            .header("Access-Control-Request-Method", "POST")
            .when().options("/social-auth/callback")
            .then()
                .header("Access-Control-Allow-Origin", "http://localhost:8082")
                .header("Access-Control-Allow-Methods", containsString("POST"));
    }
}
