import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });
let peers = [];

wss.on("connection", (ws) => {
  peers.push(ws);
  console.log("Client connected");

  ws.on("message", (msg) => {
    for (const peer of peers) {
      if (peer !== ws && peer.readyState === 1) {
        peer.send(msg.toString());
      }
    }
  });

  ws.on("close", () => {
    peers = peers.filter(p => p !== ws);
  });
});
