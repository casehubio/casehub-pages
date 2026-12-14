# Design: Verify Slack OAuth end-to-end via pages

**Issue:** casehubio/casehub-pages#815  
**Branch:** issue-815-feat-verify-slack-oauth-end-to  
**Date:** 2026-12-14

## Background

Platform#1098 (Slack OAuth provider) is closed. The `ProviderBrandRegistry` already has a
Slack brand entry (icon, label, brand colour). Slack should appear automatically in
connection management and login UI once the backend returns it as a provider. This issue
closes the loop on the pages side: verify the existing UI works, add the missing credential
paste fixture, and manually smoke-test the full OAuth flow.

## Scope

### Code changes

**1. Credential Paste gallery fixture (new)**

The `pages-credential-paste` component has no gallery example. Add:

- `examples/samples/Custom Components/Credential Paste.page.yaml`  
  Two-panel grid: component on the left (full width at top, event log below), matching the
  style of Connection Management and Login Page fixtures.

- `examples/samples/Custom Components/Credential Paste.ts`  
  Wires the component with:
  ```ts
  providers = [
    { key: 'slack',  label: 'Slack'  },
    { key: 'github', label: 'GitHub' },
    { key: 'openai', label: 'OpenAI' },
  ]
  ```
  Slack is first because it is the provider being verified. GitHub and OpenAI show the
  component is provider-agnostic, not Slack-specific. Paste events are logged to the event
  log panel.

  Credential type for Slack bot tokens is `BOT_TOKEN`; the type dropdown is left at its
  default (`API_KEY`) — users change it as needed. No special-casing in the component.

**2. Unit test additions**

`connection-management.test.ts`  
Add a test: render with a Slack `ServiceConnection` in `DISCONNECTED` state; assert that
`pages-provider-status-row` receives `connection.provider === 'slack'`. This verifies the
component correctly passes the provider ID through so `ProviderBrandRegistry` can resolve
the Slack icon and label.

`login-page.test.ts`  
Add a test: render with a Slack `ProviderConfig` (`type: 'oauth'`) in the providers list;
assert that a `pages-connect-button` element is rendered with `provider="slack"`. This
verifies the OAuth login button appears for Slack.

Both tests follow the existing mock-data pattern in those files.

### No code changes to

| File | Reason |
|------|--------|
| `connection-management.ts` | Renders any provider from the `connections` array automatically |
| `login-page.ts` | Renders any `oauth` provider from the `providers` array automatically |
| `auth-controller.ts` | Feeds real backend data to components; no Slack-specific wiring needed |
| `provider-brand-registry.ts` | Slack already registered with icon and brand colour |
| `credential-paste.ts` | Component is consumer-driven; `providers` is a passed-in property |

## Manual smoke test procedure

The full OAuth flow cannot be automated via Playwright without OAuth popup interception
machinery (flaky, high maintenance). The issue calls for a smoke test; manual is the right
call.

**Prerequisites**

1. Create a free Slack workspace at slack.com (use a personal or dedicated test workspace —
   not a work workspace).
2. At api.slack.com/apps, create a new Slack App in that workspace.
3. Under OAuth & Permissions, add redirect URI:
   ```
   http://localhost:8081/social-auth/callback/slack
   ```
4. Copy the Client ID and Client Secret from the App Credentials section.
5. Add to the platform dev backend config:
   ```
   SLACK_CLIENT_ID=<your-client-id>
   SLACK_CLIENT_SECRET=<your-client-secret>
   ```

**Flow**

1. Start the platform dev backend and `yarn dev`.
2. Navigate to Connection Management in the gallery.
3. Locate the Slack row (should appear as DISCONNECTED with Slack icon and label).
4. Click Connect — OAuth popup opens at Slack.
5. Authorize the app in the Slack popup.
6. Popup closes; connection management refreshes.
7. Verify Slack row now shows as ACTIVE.

**Credential paste check**

8. Navigate to the new Credential Paste fixture.
9. Select Slack from the provider dropdown.
10. Change type to BOT_TOKEN, paste a test token (`xoxb-...`), save.
11. Verify the CREDENTIAL_PASTE_REQUEST event appears in the event log.

## Out of scope

- Automated Playwright e2e test for the OAuth popup flow.
- Changes to `AuthController` to populate credential-paste providers dynamically from the
  backend ProviderConfig list (credential-paste is intentionally consumer-driven).
- Discord OAuth (#817, blocked on platform#1099).
- HashiCorp Vault credentials (#818, blocked on platform#881).

## References

- `packages/pages-auth/src/controllers/provider-brand-registry.ts:11` — BUILT_IN_PROVIDERS map, Slack entry at line 14
- `packages/pages-auth/src/pages/connection-management.ts` — renders ServiceConnection[] via provider-status-row
- `packages/pages-auth/src/pages/login-page.ts` — renders ProviderConfig[] oauth entries via connect-button
- `packages/pages-auth/src/pages/credential-paste.ts` — consumer-driven providers: readonly CredentialProvider[]
- `packages/pages-auth/src/controllers/auth-controller.ts:181` — refresh() feeds providers/connections from backend
- `examples/samples/Custom Components/Connection Management.ts` — existing Slack mock data (DISCONNECTED)
- `examples/samples/Custom Components/Login Page.ts` — existing Slack in providers list
- casehubio/casehub-pages#812 — provider discovery enrichment UI (prerequisite)
- casehubio/casehub-pages#814 — auth-controller static cred wiring (prerequisite, landed)
