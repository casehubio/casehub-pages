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
  Single-column layout (all items `w: 12`), matching Connection Management's layout: component
  full-width at top, event log below. Credential-paste is a single form component with no
  multiple-variant showcase, so the two-column Login Page layout does not apply.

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
Add a test: render with a Slack `ServiceConnection` in `DISCONNECTED` state; assert that the
`pages-provider-status-row` row element's `.connection.provider` JavaScript property equals
`'slack'`. Access via type cast: `(rowEl as HTMLElement & { connection: ServiceConnection }).connection.provider`.
This follows the same pattern as the existing `passes matching providerConfig to each provider-status-row`
test and verifies that the component passes the connection's provider ID through to
`pages-provider-status-row` unchanged. Brand resolution by `ProviderBrandRegistry` happens
inside the row's render; that is covered by `provider-brand-registry.test.ts` and
`provider-status-row.test.ts`.

`login-page.test.ts`  
The existing test "renders connect-button for each provider in signin mode" (line 40) already
asserts `buttons[2]!.getAttribute('provider') === 'slack'` using `OAUTH_PROVIDERS` which
includes a Slack entry. No new test is needed; the existing test covers this requirement.

**3. Fix Connection Management gallery fixture (bug)**

`examples/samples/Custom Components/Connection Management.ts` sets `connections` and `credentials`
but never sets `providers`. After #812, `connection-management.ts` resolves
`this.providers.find(p => p.providerId === conn.provider) ?? null` to get `providerConfig` for each
row. With `providers = []` (the default), `providerConfig` is always `null` on every row — the
display-name and scopes rendering path is never exercised in the gallery.

Add `mgmt.providers` matching the connections array:
```ts
mgmt.providers = [
  { providerId: 'google', displayName: 'Google', type: 'oauth', scopes: ['email', 'profile', 'calendar.readonly'] },
  { providerId: 'github', displayName: 'GitHub', type: 'oauth', scopes: ['user:email', 'repo', 'read:org'] },
  { providerId: 'slack',  displayName: 'Slack',  type: 'oauth', scopes: ['channels:read', 'chat:write'] },
];
```

**4. Fix Login Page gallery fixture (bug)**

`examples/samples/Custom Components/Login Page.ts` currently assigns plain string arrays:
```js
loginFull.providers = ['google', 'github', 'slack'];
```
`login-page.ts` renders via `this.providers.filter(p => p.type === 'oauth')`. Strings have no
`.type` property, so the filter returns empty — no login buttons render in the gallery at all.

Fix by converting all three assignments to `ProviderConfig[]` objects with `providerId`,
`displayName`, `type: 'oauth'`, and appropriate `scopes`. Slack entry: `{ providerId: 'slack',
displayName: 'Slack', type: 'oauth', scopes: ['channels:read'] }`.

**5. AuthController: disable redirect fallback**

`packages/pages-auth/src/controllers/auth-controller.ts`:

`OAuthFlowController.start()` defaults `redirectFallback` to `true`. In this architecture the
redirect URI points to the backend (`/social-auth/callback/slack`), not the pages app.
`checkRedirectReturn()` reads query params from the pages app URL — which the browser never
lands on after a redirect. When the popup is blocked, the browser silently navigates the
pages gallery to Slack's authorization URL and never returns. `checkRedirectReturn()` is
never called anywhere in `AuthController` and cannot complete the exchange.

Explicitly pass `redirectFallback: false` in both `handleConnect` and `handleConsent` calls
to `oauthFlow.start()`. When the popup is blocked, `OAuthFlowController` throws
`'popup blocked'`, `AuthController.withLoading` catches it and surfaces it via `el.error`.

**6. OAuthFlowController robustness fixes**

`packages/pages-auth/src/controllers/oauth-flow-controller.ts`:

a) **Orphaned popup on double-start**: `doCleanup()` removes the message listener and poll
   timer but does not close the popup. A second `start()` call leaves the first popup open
   with no listener. Fix by closing over `popup` in the cleanup function:

```ts
this.cleanup = () => {
  window.removeEventListener('message', onMessage);
  window.clearInterval(pollTimer);
  window.clearTimeout(timeoutId);
  popup.close();
  this.cleanup = null;
};
```

The explicit `popup.close()` in the `onMessage` success handler is then redundant but
harmless (calling `.close()` on an already-closed window is a no-op).

b) **No timeout**: `start()` returns a Promise that never rejects if the backend callback
   page fails to emit `postMessage` (e.g., the popup navigates away without posting). Add a
   2-minute timeout after which the Promise rejects with a user-visible error.

```ts
const timeoutId = window.setTimeout(() => {
  this.doCleanup();
  reject(new Error('OAuth popup timed out — please try again'));
}, 2 * 60 * 1000);
```

### No code changes to

| File | Reason |
|------|--------|
| `connection-management.ts` | Renders any provider from the `connections` array automatically |
| `login-page.ts` | Renders any `oauth` provider from the `providers` array automatically |
| `provider-brand-registry.ts` | Slack already registered with icon and brand colour |
| `credential-paste.ts` | Component is consumer-driven; `providers` is a passed-in property. `CredentialProvider` (`{ key, label }`) is intentionally a leaner interface than `ProviderConfig` — it needs only a storage key and display label; it has no use for `type`, `scopes`, or `supportsIncrementalConsent`. The `key` vs `providerId` naming inconsistency is tracked as casehubio/casehub-pages#823. |

**Known gap — AuthController + credential-paste response data (casehubio/casehub-pages#824)**

`AuthController.handleCredentialPaste()` currently calls `setProp(el, 'newCredential', ...)` and
`setProp(el, 'newCredentialSecret', ...)`, but `PagesCredentialPaste` declares neither property.
Both `setProp` calls silently no-op. The backend stores the credential correctly, but the returned
`CreatedCredentialDetail` is discarded. This is out of scope for issue-815 (the gallery fixture does
not wire `AuthController`), but tracked at casehubio/casehub-pages#824 for a follow-up fix
(remove the `setProp` calls from `handleCredentialPaste` — the paste flow stores an external secret
the user already knows; there is no one-time secret to surface).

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
4. Click Connect — OAuth popup opens at Slack. If the browser blocks the popup, an error
   message appears on the connection row (from `AuthController.withLoading` via `el.error`).
   Allow popups for `localhost` and retry.
5. Authorize the app in the Slack popup. The popup closes automatically within a few seconds.
   If it does not close within 2 minutes, the OAuth flow times out with a user-visible error —
   this indicates the backend callback page is not emitting the required `postMessage`.

   **Backend callback contract:** after Slack redirects the popup to
   `http://localhost:8081/social-auth/callback/slack`, the backend callback page must emit:
   ```js
   window.opener.postMessage(
     { type: 'oauth-callback', code: '<code>', state: '<state>' },
     window.opener.location.origin
   );
   ```
   `OAuthFlowController` resolves only on receiving this message with the correct `state`.
   If the backend callback page returns HTML without posting this message, the popup
   closes but the parent window's Promise rejects with `'OAuth popup closed by user'`.

6. Popup closes; connection management refreshes.
7. Verify Slack row now shows as CONNECTED (displayed as "Connected" in the UI).

**Credential paste check**

This is a UI-only exercise. The gallery fixture does not wire an `AuthController` —
no backend call is made. The event log confirms the form emits the correct event structure.

8. Navigate to the new Credential Paste fixture.
9. Select Slack from the provider dropdown.
10. Change type to BOT_TOKEN, paste a test token (`xoxb-...`), save.
11. Verify the `credential.paste-request` event appears in the event log (the log shows
    `e.detail.topic`). The form clears after submit — no backend confirmation is shown.

## Out of scope

- Automated Playwright e2e test for the OAuth popup flow.
- Changes to `AuthController` to populate credential-paste `providers` dynamically from the
  backend `ProviderConfig` list. `credential-paste` is intentionally consumer-driven — wiring
  it through `AuthController` would couple the component to the auth refresh lifecycle, which
  is not appropriate for all usage sites. Tracked as casehubio/casehub-pages#825.
- Renaming `CredentialProvider.key` → `CredentialProvider.providerId` for naming consistency
  with `ProviderConfig`. Tracked as casehubio/casehub-pages#823.
- Discord OAuth (#817, blocked on platform#1099).
- HashiCorp Vault credentials (#818, blocked on platform#881).

## References

- `packages/pages-auth/src/controllers/provider-brand-registry.ts:11` — BUILT_IN_PROVIDERS map, Slack entry at line 14
- `packages/pages-auth/src/controllers/oauth-flow-controller.ts` — popup-based OAuth; fix popup close in cleanup and add 2-min timeout
- `packages/pages-auth/src/controllers/auth-controller.ts:240` — handleConnect/handleConsent; set redirectFallback: false
- `packages/pages-auth/src/pages/connection-management.ts` — renders ServiceConnection[] via provider-status-row
- `packages/pages-auth/src/pages/login-page.ts` — renders ProviderConfig[] oauth entries via connect-button
- `packages/pages-auth/src/pages/credential-paste.ts` — consumer-driven providers: readonly CredentialProvider[]
- `examples/samples/Custom Components/Connection Management.ts` — existing Slack mock data (DISCONNECTED)
- `examples/samples/Custom Components/Login Page.ts` — gallery fixture (broken: uses string arrays instead of `ProviderConfig[]`; fixed in this issue)
- casehubio/casehub-pages#812 — provider discovery enrichment UI (prerequisite)
- casehubio/casehub-pages#814 — auth-controller static cred wiring (prerequisite, landed)
- casehubio/casehub-pages#823 — CredentialProvider.key → providerId rename (deferred)
- casehubio/casehub-pages#824 — handleCredentialPaste silently drops response data (deferred fix)
- casehubio/casehub-pages#825 — AuthController credential-paste provider wiring (deferred)
