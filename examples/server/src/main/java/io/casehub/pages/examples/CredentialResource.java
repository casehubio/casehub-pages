package io.casehub.pages.examples;

import io.casehub.platform.api.authn.CreateCredentialRequest;
import io.casehub.platform.api.authn.CredentialResponse;
import io.casehub.platform.api.authn.CredentialType;
import io.casehub.platform.api.authn.StaticCredentialRecord;
import io.casehub.platform.api.authn.StaticCredentialStore;
import io.casehub.platform.authn.StaticCredentialEndpointCore;
import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.DELETE;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

import java.time.Instant;
import java.util.List;

@Path("/credentials")
@Produces(MediaType.APPLICATION_JSON)
public class CredentialResource {

    @Inject StaticCredentialEndpointCore credentialCore;
    @Inject StaticCredentialStore credentialStore;

    @GET
    @Path("/list")
    public CredentialsResponse list() {
        var creds = credentialCore.listCredentials(
                AuthnProducer.ACTOR_ID, AuthnProducer.TENANCY_ID);
        return new CredentialsResponse(creds.stream().map(this::toRecord).toList());
    }

    @POST
    @Path("/create")
    @Consumes(MediaType.APPLICATION_JSON)
    public CreateResponse create(CreateRequest request) {
        var platformRequest = new CreateCredentialRequest(
                request.name(), resolveType(request.credentialType()), parseExpiry(request.expiresAt()));
        var result = credentialCore.createCredential(platformRequest,
                AuthnProducer.ACTOR_ID, AuthnProducer.TENANCY_ID);
        return new CreateResponse(toRecord(result), result.credential());
    }

    @POST
    @Path("/rotate/{credentialId}")
    @Consumes(MediaType.APPLICATION_JSON)
    public CreateResponse rotate(@PathParam("credentialId") String credentialId) {
        var result = credentialCore.rotateCredential(credentialId,
                AuthnProducer.ACTOR_ID, AuthnProducer.TENANCY_ID);
        return new CreateResponse(toRecord(result), result.credential());
    }

    @DELETE
    @Path("/revoke/{credentialId}")
    public java.util.Map<String, Object> revoke(@PathParam("credentialId") String credentialId) {
        credentialCore.revokeCredential(credentialId,
                AuthnProducer.ACTOR_ID, AuthnProducer.TENANCY_ID);
        return java.util.Map.of();
    }

    @POST
    @Path("/paste")
    @Consumes(MediaType.APPLICATION_JSON)
    public CreateResponse paste(PasteRequest request) {
        var now = Instant.now();
        var record = new StaticCredentialRecord(
                AuthnProducer.ACTOR_ID, AuthnProducer.TENANCY_ID,
                request.providerKey(),
                request.secret(), resolveType(request.credentialType()),
                now, now, null, parseExpiry(request.expiresAt()));
        credentialStore.store(record);
        var response = CredentialResponse.fromRecord(record);
        return new CreateResponse(toRecord(response, request.name()), request.secret());
    }

    private CredentialRecord toRecord(CredentialResponse r) {
        return toRecord(r, r.provider());
    }

    private CredentialRecord toRecord(CredentialResponse r, String name) {
        var prefix = r.credential() != null && r.credential().length() >= 4
                ? r.credential().substring(0, 4) : null;
        return new CredentialRecord(
                r.provider(), name, prefix,
                toTsCredentialType(r.type()),
                r.state() != null ? r.state().name() : null,
                r.createdAt() != null ? r.createdAt().toString() : null,
                null,
                r.expiresAt() != null ? r.expiresAt().toString() : null,
                null);
    }

    private static String toTsCredentialType(CredentialType type) {
        if (type == null) return null;
        if (type == CredentialType.PERSONAL_ACCESS_TOKEN) return "PAT";
        return type.name();
    }

    private static CredentialType resolveType(String credentialType) {
        if (credentialType == null) return CredentialType.API_KEY;
        if ("PAT".equals(credentialType)) return CredentialType.PERSONAL_ACCESS_TOKEN;
        return CredentialType.valueOf(credentialType);
    }

    private static Instant parseExpiry(String expiresAt) {
        if (expiresAt == null || expiresAt.isBlank()) return null;
        return Instant.parse(expiresAt);
    }

    public record CredentialsResponse(List<CredentialRecord> credentials) {}
    public record CredentialRecord(String credentialId, String name, String prefix,
                                    String credentialType, String credentialState,
                                    String createdAt, String lastUsedAt,
                                    String expiresAt, String graceExpiresAt) {}
    public record CreateRequest(String name, String credentialType, String expiresAt) {}
    public record PasteRequest(String providerKey, String name, String credentialType,
                                String secret, String expiresAt) {}
    public record CreateResponse(CredentialRecord credential, String secret) {}
}
