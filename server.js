const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const runHandler = require("./api/run");

const page = fs.readFileSync(path.join(__dirname, "public", "index.html"));
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/run") {
    runHandler(req, res).catch(error => {
      console.error("API handler failed:", error);
      if (!res.headersSent) {
        res.statusCode = 500;
        res.end("Internal server error");
      }
    });
    return;
  }

  if ((req.method === "GET" || req.method === "HEAD") && url.pathname === "/") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.statusCode = 200;
    res.end(req.method === "HEAD" ? undefined : page);
    return;
  }

  res.statusCode = 404;
  res.end("Not found");
});

const port = Number(process.env.PORT || 3000);
server.listen(port, "0.0.0.0", () => {
  console.log("OOP Portal listening on port " + port);
});
