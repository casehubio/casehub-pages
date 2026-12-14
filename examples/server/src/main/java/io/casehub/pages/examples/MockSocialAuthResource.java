package io.casehub.pages.examples;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.Map;
import java.util.UUID;

@Path("/social-auth")
@ApplicationScoped
public class MockSocialAuthResource {

    @Inject
    MockAuthStore store;

    @GET
    @Path("/authorize/{provider}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response authorize(
            @PathParam("provider") String provider,
            @HeaderParam("Origin") String origin,
            @HeaderParam("Referer") String referer) {
        String state = UUID.randomUUID().toString();
        store.setPendingOAuthState(provider, state);
        String code = "mock-code-" + UUID.randomUUID().toString().substring(0, 8);
        String galleryOrigin = origin != null ? origin
                : referer != null ? referer.replaceAll("/[^/]*$", "")
                : "http://localhost:8082";
        String callbackUrl = galleryOrigin + "/oauth-callback.html?code=" + code + "&state=" + state;
        return Response.ok(Map.of(
                "authorizationUrl", callbackUrl,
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
        String safeCode = code != null ? code.replace("'", "\\'") : "";
        String safeState = state != null ? state.replace("'", "\\'") : "";
        String html = """
                <!DOCTYPE html>
                <html><head><title>OAuth Callback</title></head>
                <body>
                <script>
                if (window.opener) {
                    window.opener.postMessage(
                        { type: 'oauth-callback', code: '%s', state: '%s' },
                        '*'
                    );
                    setTimeout(function() { window.close(); }, 500);
                } else {
                    document.body.textContent = 'OAuth complete. You can close this window.';
                }
                </script>
                </body></html>
                """.formatted(safeCode, safeState);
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
