package io.casehub.pages.auth;

import io.quarkus.arc.profile.UnlessBuildProfile;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import jakarta.ws.rs.core.Context;

import java.net.URI;
import java.util.Map;
import java.util.UUID;

@Path("/social-auth")
@UnlessBuildProfile("prod")
@ApplicationScoped
public class MockSocialAuthResource {

    @Inject
    MockAuthStore store;

    @Context
    UriInfo uriInfo;

    @GET
    @Path("/authorize/{provider}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response authorize(@PathParam("provider") String provider) {
        String state = UUID.randomUUID().toString();
        store.setPendingOAuthState(provider, state);
        URI callbackUri = uriInfo.getBaseUriBuilder()
                .path("social-auth/callback/{provider}")
                .queryParam("code", "mock-code-" + UUID.randomUUID().toString().substring(0, 8))
                .queryParam("state", state)
                .build(provider);
        return Response.ok(Map.of(
                "authorizationUrl", callbackUri.toString(),
                "state", state
        )).build();
    }

    @GET
    @Path("/callback/{provider}")
    @Produces(MediaType.TEXT_HTML)
    public Response callback(
            @PathParam("provider") String provider,
            @QueryParam("code") String code,
            @QueryParam("state") String state) {
        String html = """
                <!DOCTYPE html>
                <html><head><title>OAuth Callback</title></head>
                <body>
                <script>
                if (window.opener) {
                    window.opener.postMessage(
                        { type: 'oauth-callback', code: '%s', state: '%s' },
                        window.opener.location.origin
                    );
                    window.close();
                } else {
                    document.body.textContent = 'OAuth complete — you can close this window.';
                }
                </script>
                </body></html>
                """.formatted(
                code != null ? code.replace("'", "\\'") : "",
                state != null ? state.replace("'", "\\'") : "");
        return Response.ok(html).build();
    }

    @POST
    @Path("/callback")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response completeOAuth(Map<String, String> body) {
        String provider = body.get("provider");
        String code = body.get("code");
        String state = body.get("state");
        if (provider == null || code == null || state == null) {
            return Response.status(400).entity(Map.of("error", "provider, code, and state are required")).build();
        }
        store.connect(provider);
        return Response.ok(Map.of(
                "accessToken", "mock-access-" + UUID.randomUUID().toString().substring(0, 8),
                "expiresAt", "2027-12-14T00:00:00Z"
        )).build();
    }
}
