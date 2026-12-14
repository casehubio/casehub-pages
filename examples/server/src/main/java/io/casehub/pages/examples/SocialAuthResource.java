package io.casehub.pages.examples;

import io.casehub.platform.authn.SessionEndpointCore;
import io.casehub.platform.authn.SocialAuthEndpointCore;
import io.casehub.platform.authn.social.OAuthChallengeResponse;
import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.HttpHeaders;
import jakarta.ws.rs.core.MediaType;

import java.time.Instant;
import java.util.Map;

@Path("/social-auth")
@Produces(MediaType.APPLICATION_JSON)
public class SocialAuthResource {

    @Inject SocialAuthEndpointCore socialAuthCore;
    @Inject SessionEndpointCore sessionCore;

    @GET
    @Path("/authorize/{provider}")
    public AuthorizeResponse authorize(@PathParam("provider") String provider,
                                       @Context HttpHeaders headers) {
        var origin = headers.getHeaderString("Origin");
        if (origin == null) origin = headers.getHeaderString("Referer");
        if (origin == null) origin = "http://localhost:8081";

        var challenge = socialAuthCore.authorize(
                provider, origin, AuthnProducer.TENANCY_ID);
        var url = (challenge instanceof OAuthChallengeResponse oauth)
                ? oauth.authorizationUrl() : "";
        return new AuthorizeResponse(url, challenge.challengeId());
    }

    @POST
    @Path("/callback")
    @Consumes(MediaType.APPLICATION_JSON)
    public jakarta.ws.rs.core.Response callback(CallbackRequest request) {
        try {
            var tokens = sessionCore.create(
                    request.provider(), request.state(), Map.of("code", request.code()));
            var expiresAt = Instant.now().plusSeconds(tokens.expiresInSeconds());
            return jakarta.ws.rs.core.Response.ok(new SessionTokenResponse(
                    tokens.accessToken(), expiresAt.toString(), tokens.refreshToken())).build();
        } catch (Exception e) {
            var msg = e.getMessage() != null
                    ? e.getMessage().replace("\\", "\\\\").replace("\"", "\\\"") : "OAuth callback failed";
            return jakarta.ws.rs.core.Response.status(502)
                    .type(MediaType.APPLICATION_JSON)
                    .entity("{\"error\":\"" + msg + "\"}")
                    .build();
        }
    }

    public record AuthorizeResponse(String authorizationUrl, String state) {}
    public record CallbackRequest(String provider, String code, String state) {}
    public record SessionTokenResponse(String accessToken, String expiresAt,
                                        String refreshToken) {}
}
