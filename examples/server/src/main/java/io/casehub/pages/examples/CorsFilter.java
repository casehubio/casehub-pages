package io.casehub.pages.examples;

import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerResponseContext;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;
import org.jboss.resteasy.reactive.server.ServerResponseFilter;

public class CorsFilter {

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
    public static class AuthExceptionMapper implements ExceptionMapper<Exception> {
        @Override
        public Response toResponse(Exception e) {
            int status = 500;
            if (e instanceof io.casehub.platform.api.authn.InvalidChallengeException) status = 400;
            if (e instanceof io.casehub.platform.api.authn.UnknownMethodException) status = 404;
            return Response.status(status)
                    .type(MediaType.APPLICATION_JSON)
                    .entity("{\"error\":\"" + escapeJson(e.getMessage()) + "\"}")
                    .build();
        }

        private static String escapeJson(String s) {
            if (s == null) return "Internal error";
            return s.replace("\\", "\\\\").replace("\"", "\\\"");
        }
    }
}