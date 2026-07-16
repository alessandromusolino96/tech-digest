# Tech Digest

Digest giornaliero sulle tendenze frontend (JavaScript, Node.js, React, PWA, AI-aware).

## Stack attuale

- **Node.js** + TypeScript (`tsx`)
- **HTTP server** nativo (`node:http`) — API JSON
- **rss-parser** — feed JavaScript Weekly
- **Vite** — frontend con HMR e proxy verso l’API
- **Vitest** — unit test sulla logica RSS
- HTML semantico + CSS moderno (Grid, Flexbox, custom properties)

## Requisiti

- Node.js 20+ (consigliato 22+)
- npm

## Setup

```bash
git clone git@github.com:alessandromusolino96/tech-digest.git
cd tech-digest
npm install
```

## Sviluppo

Serve **due processi**: backend API + frontend Vite.

```bash
# Terminale 1 — API su http://localhost:3000
npm run dev:server

# Terminale 2 — Landing su http://localhost:5173
npm run dev:client
```

- Landing: [http://localhost:5173](http://localhost:5173)
- API feed: [http://localhost:5173/api/feed](http://localhost:5173/api/feed) (proxata a `:3000`)
- API diretta: [http://localhost:3000/api/feed](http://localhost:3000/api/feed)

## Script

| Comando              | Descrizione                                    |
| -------------------- | ---------------------------------------------- |
| `npm run dev:server` | Server Node con watch                          |
| `npm run dev:client` | Vite (HMR)                                     |
| `npm start`          | API + static da `dist/` (dopo `npm run build`) |
| `npm run cli`        | CLI: stampa i titoli del feed in terminale     |
| `npm run build`      | Build frontend → `dist/`                       |
| `npm run preview`    | Anteprima della build Vite                     |
| `npm run typecheck`  | TypeScript senza emit                          |
| `npm test`           | Esegue i test Vitest una volta                 |
| `npm run test:watch` | Vitest in watch mode                           |

## Struttura

```
tech-digest/
├── client/           # Frontend (Vite)
│   ├── index.html
│   └── styles.css
├── dist/             # Build Vite (generata, non editare a mano)
├── src/
│   ├── __tests__/    # Unit test (Vitest)
│   ├── feed.ts       # Fetch e format RSS
│   ├── server.ts     # HTTP server + routes
│   ├── static.ts     # Serve file statici
│   ├── index.ts      # Entrypoint CLI
│   └── types.ts      # Interfacce TypeScript
├── vite.config.ts    # root: client, proxy /api → :3000
├── vitest.config.ts  # include: src/**/*.test.ts
└── package.json
```

## API

### `GET /api/feed`

Restituisce il feed formattato:

```json
{
  "feedTitle": "JavaScript Weekly",
  "articles": [
    {
      "title": "...",
      "link": "https://...",
      "pubDate": "..."
    }
  ]
}
```

## Licenza

MIT
