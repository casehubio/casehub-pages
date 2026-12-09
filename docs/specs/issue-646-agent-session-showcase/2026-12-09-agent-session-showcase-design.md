# Agent Session Showcase — Multi-Turn Streaming Conversation Demo

**Issue:** casehubio/casehub-pages#646
**Branch:** issue-646-agent-session-showcase
**Status:** Design approved

## Overview

An interactive chat-style showcase demonstrating the agent session lifecycle (open, query, clear, close) with visible streaming responses. Lives in `examples/samples/Scenarios/Agent Sessions` as a page YAML + companion TS, backed by new Quarkus endpoints that proxy to `SimulatedSessionPipeline`.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│  Browser (Agent Sessions.ts)                            │
│                                                         │
│  ┌──────────────┐    ┌────────────────────────────────┐ │
│  │ REST client   │    │ WebSocket client               │ │
│  │ open/clear/   │    │ ws://localhost:8090/ws/session/ │ │
│  │ close         │    │ {name}                         │ │
│  └──────┬───────┘    └───────────┬────────────────────┘ │
└─────────┼────────────────────────┼──────────────────────┘
          │                        │
          ▼                        ▼
┌─────────────────────────────────────────────────────────┐
│  Quarkus Server (examples/server)                       │
│                                                         │
│  AgentSessionResource.java    AgentSessionSocket.java   │
│  POST /api/sessions/{name}    ws://.../ws/session/{name}│
│  POST /api/sessions/{name}/clear                        │
│  DELETE /api/sessions/{name}                             │
│         │                        │                      │
│         └──────────┬─────────────┘                      │
│                    ▼                                    │
│         DemoSessionManager (Java)                       │
│         ├─ Map<name, DemoSession>                       │
│         └─ canned responses, word-by-word streaming     │
└─────────────────────────────────────────────────────────┘
```

## Components

### 1. Quarkus REST endpoint — `AgentSessionResource.java`

New JAX-RS resource in `examples/server/src/main/java/io/casehub/pages/examples/`.

| Method | Path | Body | Returns |
|--------|------|------|---------|
| `POST` | `/api/sessions/{name}` | `{ "system": "...", "model": "..." }` | `{ "session": "{name}" }` |
| `POST` | `/api/sessions/{name}/clear` | — | `{ "session": "{name}", "cleared": true }` |
| `DELETE` | `/api/sessions/{name}` | — | `{ "session": "{name}", "closed": true }` |

Internally holds a singleton `DemoSessionManager` — a simple `Map<String, DemoSession>` where each `DemoSession` tracks a query counter and cycles through canned responses. No dependency on the TS `SimulatedSessionPipeline`; the Java side is a self-contained demo implementation.

### 2. Quarkus WebSocket endpoint — `AgentSessionSocket.java`

New WebSocket endpoint using `quarkus-websockets-next`.

- **Path:** `ws://localhost:8090/ws/session/{name}`
- **Client sends:** `{ "user": "prompt text" }`
- **Server sends:** Sequence of `{ "kind": "text-delta", "text": "word " }` events followed by `{ "kind": "invocation-complete", "inputTokens": N, "outputTokens": N, "durationMs": N }`
- Each text-delta contains one word (using `chunkToStream` with `chunkStrategy: 'word'` and `delayMs: 30`)

### 3. Showcase page — `Agent Sessions.page.yaml`

Grid layout in `examples/samples/Scenarios/`:

- **Row 0 (full width):** Header with title, "start the backend" note, session state indicator, and control buttons (Open / Clear / Close)
- **Row 1 columns 0-7:** Chat area — scrollable div with chat bubbles. User messages have accent background, agent responses have neutral background. During streaming, a blinking cursor follows the last word.
- **Row 1 columns 8-11:** Info panel — session status (open/closed), message count, token usage from invocation-complete events, and 3-4 suggested queries as clickable chips for the walkthrough

### 4. Companion script — `Agent Sessions.ts`

Client-side JavaScript (follows existing showcase pattern — `var` declarations, `window.casehubPages` access):

**Session lifecycle:**
- "Open" button: `POST /api/sessions/demo` with system prompt, opens WebSocket to `ws://localhost:8090/ws/session/demo`, updates status to "open"
- "Close" button: Closes WebSocket, `DELETE /api/sessions/demo`, updates status to "closed", disables input

**Query flow:**
- User types in input field, presses Enter or clicks Send
- Adds user bubble to chat area
- Sends `{ "user": "..." }` over WebSocket
- Creates agent bubble, appends each text-delta's text to it
- On invocation-complete: stops cursor animation, updates token counts

**Clear:**
- `POST /api/sessions/demo/clear`
- Adds system message bubble ("Conversation history cleared")
- Does not clear the visible chat — user can see previous messages but the agent won't remember them

**Error handling:**
- If WebSocket disconnects: show reconnect indicator, disable input
- If REST call fails: show error in status area

### 5. Corpus content

Hardcoded in `DemoSessionManager`. 5 streaming responses themed as a helpful assistant discussing a software project. Each is 50-80 words, streamed word-by-word at 30ms delay (~2-3 seconds visible streaming per response). Successive queries cycle through responses via a counter.

Example responses:
1. Greeting + project overview
2. Architecture recommendation
3. Testing strategy suggestion
4. Performance optimisation tip
5. Deployment checklist

After `clear()`, the counter resets so the first query post-clear gets response #1 again — demonstrating that history was lost.

## Demo walkthrough (suggested, not enforced)

1. Click **Open** — session status turns green, input field activates
2. Type "What should we build first?" → agent streams a greeting + project overview
3. Type "How should we structure the code?" → agent streams architecture recommendation (shows multi-turn — different response)
4. Click **Clear** — system message appears, counter resets
5. Type "What should we build first?" → agent streams the greeting again (proves history is gone)
6. Click **Close** — session status turns grey, input disables

## Files

| File | Action | Description |
|------|--------|-------------|
| `examples/samples/Scenarios/Agent Sessions.page.yaml` | Create | Showcase page with grid layout |
| `examples/samples/Scenarios/Agent Sessions.ts` | Create | Companion script with chat UI logic |
| `examples/server/.../AgentSessionResource.java` | Create | REST endpoints for session lifecycle |
| `examples/server/.../AgentSessionSocket.java` | Create | WebSocket endpoint for streaming queries |

## Dependencies

- `quarkus-websockets-next` and `quarkus-rest-jackson` (already in server pom.xml)
- Agent session API design from #642 (open/query/clear/close lifecycle)
- Streaming chunking concept from #645 (word-by-word with delay)

## References

- packages/yaml-core/src/step/invoke/session-pipeline.ts — SessionPipeline interface, AgentEvent type
- packages/yaml-core/src/simulation/session/simulated-session-pipeline.ts — SimulatedSessionPipeline implementation
- packages/yaml-core/src/simulation/session/simulated-session.ts — SimulatedAgentSession with corpus lookup
- packages/yaml-core/src/simulation/streaming.ts — chunkToStream, StreamingCorpusDatum
- packages/yaml-core/src/step/definition-parser.ts:164-201 — invoke binding parsing for agent-session-*
- examples/samples/Scenarios/External Calls.ts — existing showcase companion script pattern
- examples/server/pom.xml — Quarkus dependencies
- examples/server/.../DemoEventGenerator.java — existing server-side demo data pattern
- Issue #642 — agent session handlers (landed)
- Issue #645 — streaming simulation API (landed)
