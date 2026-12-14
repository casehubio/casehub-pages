package io.casehub.pages.examples;

import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

import java.time.Instant;

@Path("/sessions")
@Produces(MediaType.APPLICATION_JSON)
public class SessionResource {

    @Inject AuthnService authnService;

    @POST
    @Path("/refresh")
    @Consumes(MediaType.APPLICATION_JSON)
    public SessionTokenResponse refresh(RefreshRequest request) {
        var tokens = authnService.refreshSession(request.refreshToken());
        var expiresAt = Instant.now().plusSeconds(tokens.expiresInSeconds());
        return new SessionTokenResponse(
                tokens.accessToken(), expiresAt.toString(), tokens.refreshToken());
    }

    public record RefreshRequest(String refreshToken) {}
    public record SessionTokenResponse(String accessToken, String expiresAt,
                                        String refreshToken) {}
}
