# Decisions — issue-795 User Identity Profile

## D1: Connected provider data in identity-profile

**Choice:** Accept `ServiceConnection[]` as an additional prop alongside `UserProfile`
**Alternatives:**
- Name-only view — show provider strings from `/api/identity/me` with no scope detail; simpler but loses the richness `pages-provider-status-row` already provides
- Delegate to connection-management — link out to existing component; avoids duplication but breaks the "one settings page" goal
**Rationale:** The full profile is a settings page; users need scope detail (what's connected, what's missing) to make informed decisions about their connections.
**Trade-offs:** Caller must supply both `UserProfile` and `ServiceConnection[]`; two API calls instead of one.
**Sources:** `packages/pages-auth/src/primitives/provider-status-row.ts`, casehubio/platform#1103
**Exploration:** quick
**Status:** captured

---

## D2: Package placement

**Choice:** Extend existing `packages/pages-auth`
**Alternatives:**
- New `pages-identity` package — cleaner conceptual split but imports from pages-auth anyway; overhead for two components
- `pages-ui` — dev-tooling package, wrong home for production auth UI
**Rationale:** New components depend on primitives and types already in pages-auth; co-location avoids cross-package imports and keeps all auth UI together.
**Trade-offs:** pages-auth grows; could split later if the package becomes too large.
**Sources:** `packages/pages-auth/src/index.ts`
**Exploration:** quick
**Status:** captured

---

## D3: Badge expand behaviour

**Choice:** Self-contained popover — badge renders its own dropdown showing display name, auth method, connected provider name pills (no scope detail), and a logout button.
**Alternatives:**
- Emit event only — maximally flexible but shifts coordination burden to every caller
- Full provider rows in popover — needs `ServiceConnection[]` on the badge too; too heavy for a navbar widget
**Rationale:** A badge is a compact, self-contained widget. Callers shouldn't need to wire a separate popover for the common case; scope detail belongs on the full profile page, not the navbar.
**Trade-offs:** Popover z-index / overflow clipping in deeply nested headers must be managed with `position: fixed` or the Popover API.
**Sources:** `packages/pages-ui/src/auth/identity-widget.ts` (prior art, dev-only)
**Exploration:** quick
**Status:** captured

---

## D4: File layout within pages-auth

**Choice:** Extend existing `src/primitives/` and `src/pages/` folders — `identity-badge` and `static-credential-row` go in primitives, `identity-profile` goes in pages.
**Alternatives:**
- New `src/identity/` subdirectory — collocated but diverges from established layout
- Flat at `src/` root — adds noise with no benefit
**Rationale:** Perfectly consistent with the existing structure (`connection-management` and `login-page` are already in `pages/`; all row/button primitives are in `primitives/`).
**Trade-offs:** None material.
**Sources:** `packages/pages-auth/src/pages/`, `packages/pages-auth/src/primitives/`
**Exploration:** quick
**Status:** captured
