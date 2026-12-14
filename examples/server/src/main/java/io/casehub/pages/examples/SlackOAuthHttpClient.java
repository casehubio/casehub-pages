package io.casehub.pages.examples;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.casehub.platform.authn.social.OAuthException;
import io.casehub.platform.authn.social.OAuthHttpClient;
import io.casehub.platform.authn.social.OAuthTokenResponse;

import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.stream.Collectors;

public class SlackOAuthHttpClient implements OAuthHttpClient {

    private static final ObjectMapper JSON = new ObjectMapper();
    private static final TypeReference<Map<String, Object>> MAP_TYPE = new TypeReference<>() {};

    private final OAuthHttpClient delegate;
    private final HttpClient httpClient;

    public SlackOAuthHttpClient(OAuthHttpClient delegate) {
        this.delegate = delegate;
        this.httpClient = HttpClient.newHttpClient();
    }

    @Override
    @SuppressWarnings("unchecked")
    public OAuthTokenResponse exchangeCode(String tokenEndpoint, Map<String, String> params) {
        String body = params.entrySet().stream()
                .map(e -> URLEncoder.encode(e.getKey(), StandardCharsets.UTF_8)
                        + "=" + URLEncoder.encode(e.getValue(), StandardCharsets.UTF_8))
                .collect(Collectors.joining("&"));

        var request = HttpRequest.newBuilder()
                .uri(URI.create(tokenEndpoint))
                .header("Content-Type", "application/x-www-form-urlencoded")
                .header("Accept", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(body))
                .build();

        try {
            var response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() != 200) {
                throw new OAuthException("Token exchange failed: HTTP " + response.statusCode()
                        + " — " + response.body());
            }
            Map<String, Object> json = JSON.readValue(response.body(), MAP_TYPE);

            var accessToken = (String) json.get("access_token");
            var scope = (String) json.get("scope");

            if (accessToken == null) {
                var authedUser = (Map<String, Object>) json.get("authed_user");
                if (authedUser != null) {
                    accessToken = (String) authedUser.get("access_token");
                    if (scope == null) scope = (String) authedUser.get("scope");
                }
            }

            if (accessToken == null) {
                throw new OAuthException("Token exchange returned no access_token: " + response.body());
            }

            return new OAuthTokenResponse(
                    accessToken,
                    (String) json.get("refresh_token"),
                    (String) json.get("id_token"),
                    json.containsKey("expires_in") ? ((Number) json.get("expires_in")).longValue() : 0,
                    (String) json.get("token_type"),
                    scope);
        } catch (IOException | InterruptedException e) {
            if (e instanceof InterruptedException) Thread.currentThread().interrupt();
            throw new OAuthException("Token exchange request failed: " + e.getMessage(), e);
        }
    }

    @Override
    public Map<String, Object> fetchUserInfo(String userInfoEndpoint, String accessToken) {
        return delegate.fetchUserInfo(userInfoEndpoint, accessToken);
    }
}
