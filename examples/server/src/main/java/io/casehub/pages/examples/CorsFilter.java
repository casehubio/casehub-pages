package io.casehub.pages.examples;

import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerResponseContext;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;
import org.jboss.resteasy.reactive.server.ServerRequestFilter;
import org.jboss.resteasy.reactive.server.ServerResponseFilter;

public class CorsFilter {

    @ServerRequestFilter
    public Response handlePreflight(ContainerRequestContext request) {
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            String origin = request.getHeaderString("Origin");
            if (origin != null) {
                return Response.ok()
                        .header("Access-Control-Allow-Origin", origin)
                        .header("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS")
                        .header("Access-Control-Allow-Headers", "Content-Type, Accept, Authorization")
                        .header("Access-Control-Allow-Credentials", "true")
                        .header("Access-Control-Max-Age", "86400")
                        .build();
            }
        }
        return null;
    }

    @ServerResponseFilter
    public void addCorsHeaders(ContainerRequestContext request, ContainerResponseContext response) {
        String origin = request.getHeaderString("Origin");
        if (origin != null) {
            response.getHeaders().putSingle("Access-Control-Allow-Origin", origin);
            response.getHeaders().putSingle("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
            response.getHeaders().putSingle("Access-Control-Allow-Headers", "Content-Type, Accept, Authorization");
            response.getHeaders().putSingle("Access-Control-Allow-Credentials", "true");
        }
    }

    @Provider
    public static class InvalidChallengeMapper
            implements ExceptionMapper<io.casehub.platform.api.authn.InvalidChallengeException> {
        @Override
        public Response toResponse(io.casehub.platform.api.authn.InvalidChallengeException e) {
            return errorResponse(400, e.getMessage());
        }
    }

    @Provider
    public static class UnknownMethodMapper
            implements ExceptionMapper<io.casehub.platform.api.authn.UnknownMethodException> {
        @Override
        public Response toResponse(io.casehub.platform.api.authn.UnknownMethodException e) {
            return errorResponse(404, e.getMessage());
        }
    }

    @Provider
    public static class OAuthExceptionMapper
            implements ExceptionMapper<io.casehub.platform.authn.social.OAuthException> {
        @Override
        public Response toResponse(io.casehub.platform.authn.social.OAuthException e) {
            return errorResponse(502, e.getMessage());
        }
    }

    private static Response errorResponse(int status, String message) {
        var msg = message != null ? message.replace("\\", "\\\\").replace("\"", "\\\"") : "Error";
        return Response.status(status)
                .type(MediaType.APPLICATION_JSON)
                .entity("{\"error\":\"" + msg + "\"}")
                .build();
    }
}