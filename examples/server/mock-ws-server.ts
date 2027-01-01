import { WebSocketServer, WebSocket } from "ws";

const PORT = Number(process.env.MOCK_WS_PORT) || 8082;

const wss = new WebSocketServer({ port: PORT });

const DEMO_COLUMNS = [
  { id: "type", type: "LABEL" },
  { id: "source", type: "LABEL" },
  { id: "value", type: "NUMBER" },
  { id: "timestamp", type: "DATE" },
];

const EVENT_TYPES = ["claim", "alert", "metric"];
const SOURCES = ["sensor-1", "sensor-2", "gateway", "edge-node"];

function generateRow(): (string | number)[] {
  const type = EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)]!;
  const source = SOURCES[Math.floor(Math.random() * SOURCES.length)]!;
  const value = Math.round(Math.random() * 100);
  const timestamp = Date.now();
  return [type, source, value, timestamp];
}

// Speaks the current push wire protocol (see pages-data push-wire.ts / push-source.ts):
// client sends {op:"subscribe", id, dataset}; server replies ack, a snapshot, then periodic appends.
wss.on("connection", (ws: WebSocket) => {
  const intervals: ReturnType<typeof setInterval>[] = [];
  let seq = 0;

  ws.on("message", (data: Buffer) => {
    try {
      const msg = JSON.parse(data.toString());

      if (msg.op === "subscribe") {
        const dataset = msg.dataset ?? "events";
        ws.send(JSON.stringify({ op: "ack", id: msg.id }));
        ws.send(
          JSON.stringify({
            op: "snapshot",
            dataset,
            columns: DEMO_COLUMNS,
            rows: [generateRow(), generateRow(), generateRow()],
            seq: String(++seq),
          })
        );
        intervals.push(
          setInterval(() => {
            ws.send(
              JSON.stringify({
                op: "append",
                dataset,
                columns: DEMO_COLUMNS,
                rows: [generateRow()],
                seq: String(++seq),
              })
            );
          }, 2000)
        );
      } else if (msg.op === "listen" || msg.op === "unsubscribe" || msg.op === "unlisten") {
        ws.send(JSON.stringify({ op: "ack", id: msg.id }));
      }
    } catch {
      // ignore malformed messages
    }
  });

  ws.on("close", () => {
    intervals.forEach(clearInterval);
  });
});

console.log(`Mock WS server listening on port ${PORT}`);
