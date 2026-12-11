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

wss.on("connection", (ws: WebSocket) => {
  let interval: ReturnType<typeof setInterval> | null = null;
  let seq = 0;

  ws.on("message", (data: Buffer) => {
    try {
      const msg = JSON.parse(data.toString());

      if (msg.type === "listen") {
        ws.send(
          JSON.stringify({
            type: "dataset",
            uuid: msg.datasets?.[0] ?? "events",
            columns: DEMO_COLUMNS,
          })
        );

        interval = setInterval(() => {
          seq++;
          const row = generateRow();
          ws.send(
            JSON.stringify({
              type: "data",
              uuid: msg.datasets?.[0] ?? "events",
              topic: "demo:events",
              seq,
              rows: [row],
            })
          );
        }, 2000);
      }
    } catch {
      // ignore malformed messages
    }
  });

  ws.on("close", () => {
    if (interval) clearInterval(interval);
  });
});

console.log(`Mock WS server listening on port ${PORT}`);
