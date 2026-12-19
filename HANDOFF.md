# HANDOFF — casehub-pages

## Last Session

Redesigned credential entry points (#831, #833). Replaced `+ Add` choice panel with direct `+ OAuth` / `+ Token` buttons. Added Delete to credential rows, wired through AuthController. Removed backend synthesis of phantom DISCONNECTED connections — credentials appear only when created. Gallery consolidated into one two-tab example (Provider Configuration + Credentials). Code review fixes: dead `renderAddPanel` removed, Cancel button bug fixed, 5 delete tests added.

Platform team shipped named-connection API (platform#1176): `name`/`isDefault` on `ServiceConnection` and `OAuthTokenRecord`, `findByName`/`deleteByName`/`findAllForProvider`/`setDefault` on `OAuthTokenStore`. Backend limitation of one OAuth connection per provider is now unblocked.

## Immediate Next Step

#832 — wire the new platform named-connection API end-to-end. Update examples server `ConnectionResource`, TypeScript `ServiceConnection` type, `AuthController` payloads, and `credential-row` to display connection names. Enables 1..N OAuth credentials per provider per user.

## References

- `docs/blog/2026-12-19-mdp01-credential-entry-points.md` — session diary
- `packages/pages-auth/src/primitives/provider-status-row.ts` — `+ OAuth` / `+ Token` entry points
- `packages/pages-auth/src/primitives/credential-row.ts` — delete button + handler
- `packages/pages-auth/src/controllers/auth-controller.ts` — `credential.delete` wiring
- `examples/server/src/main/java/io/casehub/pages/examples/ConnectionResource.java` — backend
- GitHub: casehubio/casehub-pages#832, casehubio/platform#1176
