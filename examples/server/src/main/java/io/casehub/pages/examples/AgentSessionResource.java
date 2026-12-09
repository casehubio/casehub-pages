package io.casehub.pages.examples;

import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.DELETE;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.Map;

@Path("/api/sessions")
@Produces(MediaType.APPLICATION_JSON)
public class AgentSessionResource {

    @Inject DemoSessionManager sessionManager;

    @POST
    @Path("{name}")
    @Consumes(MediaType.APPLICATION_JSON)
    public Map<String, Object> open(@PathParam("name") String name, Map<String, String> body) {
        sessionManager.open(name);
        return Map.of("session", name);
    }

    @POST
    @Path("{name}/clear")
    public Response clear(@PathParam("name") String name) {
        if (!sessionManager.clear(name)) {
            return Response.status(404).entity(Map.of("error", "Session not found: " + name)).build();
        }
        return Response.ok(Map.of("session", name, "cleared", true)).build();
    }

    @DELETE
    @Path("{name}")
    public Response close(@PathParam("name") String name) {
        if (!sessionManager.close(name)) {
            return Response.status(404).entity(Map.of("error", "Session not found: " + name)).build();
        }
        return Response.ok(Map.of("session", name, "closed", true)).build();
    }
}
