import http from "node:http";
import { fetchFeed, formatArticles } from "./feed.js";
import { serveStatic } from "./static.js";

const PORT = Number(process.env.PORT) || 3000;

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  if (method === "GET" && url === "/api/feed") {
    try {
      const feed = await fetchFeed();
      const data = formatArticles(feed);

      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(data, null, 2));
      return;
    } catch {
      res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "Impossibile recuperare il feed" }));
      return;
    }
  }

  if (method === "GET") {
    const file = await serveStatic(url);

    if (file) {
      res.writeHead(200, { "Content-Type": file.contentType });
      res.end(file.content);
      return;
    }
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Route non trovata", path: url }));
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
