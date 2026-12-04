const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 4173;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8"
};

// In-memory relay store for Together Mode rooms
const rooms = new Map();

function cleanupRooms() {
  const now = Date.now();
  for (const [code, room] of rooms.entries()) {
    for (const [pid, peer] of room.peers.entries()) {
      if (now - peer.updatedAt > 12000) {
        room.peers.delete(pid);
      }
    }
    if (room.peers.size === 0) {
      rooms.delete(code);
    }
  }
}

function handleRoomApi(req, res, code) {
  if (req.method !== "POST") {
    res.writeHead(405, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ error: "Method not allowed" }));
  }

  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
    if (body.length > 512 * 1024) req.destroy();
  });

  req.on("end", () => {
    try {
      cleanupRooms();
      const payload = JSON.parse(body || "{}");
      const peerId = String(payload.peerId || "").slice(0, 32);
      if (!peerId) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ error: "Missing peerId" }));
      }

      if (!rooms.has(code)) {
        rooms.set(code, { peers: new Map(), snapId: 0 });
      }
      const room = rooms.get(code);

      if (payload.leave) {
        room.peers.delete(peerId);
        if (room.peers.size === 0) rooms.delete(code);
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ ok: true }));
      }

      const prev = room.peers.get(peerId) || {};
      room.peers.set(peerId, {
        frame: typeof payload.frame === "string" ? payload.frame : prev.frame || null,
        updatedAt: Date.now()
      });

      if (payload.triggerSnap) {
        room.snapId = Date.now();
      }

      let remoteFrame = null;
      let peerConnected = false;
      for (const [pid, peer] of room.peers.entries()) {
        if (pid !== peerId) {
          peerConnected = true;
          remoteFrame = peer.frame || null;
          break;
        }
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          ok: true,
          peerConnected,
          remoteFrame,
          snapId: room.snapId
        })
      );
    } catch {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid JSON" }));
    }
  });
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath.startsWith("/api/room/")) {
    const code = urlPath.replace("/api/room/", "").replace(/[^a-zA-Z0-9_-]/g, "").toUpperCase();
    if (!code) {
      res.writeHead(400, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Invalid room code" }));
    }
    return handleRoomApi(req, res, code);
  }

  const relPath = urlPath === "/" || urlPath === "/id" ? "index.html" : urlPath.replace(/^\/+/, "");
  const filePath = path.join(ROOT, relPath);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("Not Found");
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Hugo demo server running at http://localhost:${PORT}`);
});
