import http from "node:http";
import { fetchFeed, formatArticles } from "./feed.js";
import { serveStatic } from "./static.js";
import { newsletterSchema } from "./schemas/newsletter.js";
import { readJsonBody, saveSubscriber } from "./subscribe.js";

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

  if (method === "POST" && url === "/api/subscribe") {
    try {
      const body = await readJsonBody(req);
      const parsed = newsletterSchema.safeParse(body);

      if (!parsed.success) {
        res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
        res.end(
          JSON.stringify({
            error: "Dati non validi",
            details: parsed.error.flatten(),
          }),
        );
        return;
      }

      const { name, email } = parsed.data;
      const { created } = await saveSubscriber({ name, email });

      if (!created) {
        res.writeHead(409, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ error: "Email già iscritta", email }));
        return;
      }

      res.writeHead(201, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ ok: true, email, created: true }));
      return;
    } catch {
      res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "Body JSON non valido" }));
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
