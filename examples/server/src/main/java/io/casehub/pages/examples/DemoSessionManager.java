package io.casehub.pages.examples;

import jakarta.enterprise.context.ApplicationScoped;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@ApplicationScoped
public class DemoSessionManager {

    private static final List<String> RESPONSES = List.of(
        "Great question! For a new project, I'd recommend starting with the core domain model. Define your key entities and their relationships first, then build outward. This gives you a solid foundation that the rest of the architecture can grow around. Focus on getting the data model right before worrying about frameworks or infrastructure.",
        "For the code structure, I'd suggest a hexagonal architecture approach. Keep your domain logic in the center with no external dependencies, then add adapters for persistence, HTTP, and messaging around it. This makes testing straightforward and lets you swap infrastructure components without touching business rules.",
        "Testing strategy is crucial early on. Start with unit tests for your domain logic — these should be fast and have zero dependencies on databases or external services. Then add integration tests for your adapters, and a small number of end-to-end tests for critical paths. Aim for the testing pyramid: many unit tests, fewer integration tests, minimal E2E tests.",
        "For performance, the biggest wins come from reducing unnecessary work rather than optimizing hot paths. Batch your database queries instead of N+1 loops, cache reference data that rarely changes, and use connection pooling. Profile before you optimize — intuition about bottlenecks is usually wrong.",
        "Deployment checklist: set up CI/CD first, even before your first feature is complete. Automate everything — builds, tests, linting, security scans. Use feature flags for gradual rollouts. Have a rollback plan tested before you need it. Monitor error rates and latency from day one, not after the first incident."
    );

    private final Map<String, DemoSession> sessions = new ConcurrentHashMap<>();

    public void open(String name) {
        sessions.put(name, new DemoSession());
    }

    public boolean has(String name) {
        return sessions.containsKey(name);
    }

    public String query(String name) {
        var session = sessions.get(name);
        if (session == null) return null;
        return session.nextResponse();
    }

    public boolean clear(String name) {
        var session = sessions.get(name);
        if (session == null) return false;
        session.reset();
        return true;
    }

    public boolean close(String name) {
        return sessions.remove(name) != null;
    }

    private static class DemoSession {
        private int counter = 0;

        String nextResponse() {
            var response = RESPONSES.get(counter % RESPONSES.size());
            counter++;
            return response;
        }

        void reset() {
            counter = 0;
        }
    }
}
