# Decisions — issue-797 provider-scoped token forwarding

## D1: SessionBridge API shape for provider tokens

**Choice:** Factory method — `bridge.providerTokenFn(provider)` returns `() => string | null`
**Alternatives:**
- Auto-registration with `providers: string[]` at construction — eager fetch, bridge must know consumers upfront
- Explicit async `getProviderToken(provider)` — breaks synchronous token function contract
**Rationale:** Matches the existing `tokenFn` pattern; lazy per-provider caching; bridge has no coupling to its consumers
**Trade-offs:** Site author must call `bridge.providerTokenFn('google')` explicitly for each provider they need
**Sources:** `packages/pages-auth/src/session/session-bridge.ts` — existing tokenFn pattern
**Exploration:** quick
**Status:** captured
