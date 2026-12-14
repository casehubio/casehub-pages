# HANDOFF — casehub-pages

## Last Session

Branch `issue-815-feat-verify-slack-oauth-end-to` covering #815 (Slack OAuth end-to-end) and #826 (mock auth backend).

**#815 code changes — complete:**
- Fixed Login Page gallery fixture (`string[]` → `ProviderConfig[]`) — buttons were invisible
- Fixed Connection Management gallery fixture (missing `providers` wiring)
- Created Credential Paste gallery fixture with Slack/GitHub/OpenAI providers
- Added Slack DISCONNECTED unit test for connection-management (237 tests pass)
- OAuthFlowController: popup closed in cleanup, 2-min timeout added
- AuthController: `redirectFallback: false` in handleConnect/handleConsent

**#826 mock auth backend — in progress:**
- Created mock auth endpoints in examples server, tested end-to-end (authorize → popup → connect)
- Safari cross-origin fix: callback page served from gallery origin so `window.opener` preserved
- Mock endpoints removed — replaced with platform `authn-core`, `authn-inmem`, `authn-social-core` dependencies
- **Next step:** write JAX-RS adapters that delegate to the real platform core classes

**Design review tooling fix (soredium):** `design-review/review.py` defaulted `--model opus` → Opus 5.5 (no Vertex quota). Fixed to read `~/.claude/settings.json` and derive `claude-sonnet-4-6`. Committed and synced.

**Slack App configured:** "Demo App" in `casehub` test workspace. Client ID `12885550104307.12886515871253`. Redirect URL `http://localhost:8081/social-auth/callback/slack`. Scope `channels:read`.

## Immediate Next Step

Write JAX-RS adapters in `examples/server/` for platform auth core classes. Dependencies already in `pom.xml`. Wrap: `SocialAuthEndpointCore`, `ConnectionEndpointCore`, `IdentityEndpointCore`, `StaticCredentialEndpointCore`. Use `authn-inmem` for storage. Then test real Slack OAuth through the gallery.

## Cross-Module

- platform#1098 (Slack OAuth provider) — closed, definition at `META-INF/casehub/oauth-providers/slack.json`
- platform#1099 (Discord OAuth) — blocks #817
- platform#881 (HashiCorp Vault) — blocks #818
- platform#1157 (server-query credential resolution) — prerequisite for removing `providerTokens`

## References

- `docs/specs/issue-815-feat-verify-slack-oauth-end-to/2026-12-14-slack-oauth-verification-design.md` — spec
- `examples/server/pom.xml` — platform authn deps added
- `examples/samples/Server/Connection Management.page.yaml` — live Server tab fixture
- `examples/samples/oauth-callback.html` — same-origin OAuth callback page
- `examples/src/casehub-entry.ts` — AuthController exported for gallery fixtures
- `.notes/.plan` — queue (#815 active, #816–#822 remaining)
