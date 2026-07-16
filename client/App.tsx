import { useEffect, useState } from "react";
import { useTheme } from "./context/ThemeContext";
import { FeedList } from "./components/FeedList";
import type { FeedData } from "./types";

export default function App() {
  const [feed, setFeed] = useState<FeedData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    async function loadFeed() {
      try {
        const response = await fetch("/api/feed");

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data: FeedData = await response.json();
        setFeed(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Errore sconosciuto");
      } finally {
        setLoading(false);
      }
    }

    loadFeed();
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="container">
          <a href="/" className="logo">
            Tech Digest
          </a>
          <nav aria-label="Navigazione principale">
            <a href="#feed">Feed</a>
            <a href="/api/feed" target="_blank" rel="noopener">
              API
            </a>
          </nav>
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="Cambia tema">
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <p className="hero__eyebrow">Frontend trends, ogni giorno</p>
            <h1>Trend Feed</h1>
          </div>
        </section>

        <section id="feed" className="feed">
          <div className="container">
            <h2>{feed?.feedTitle ?? "Ultimi articoli"}</h2>

            {loading && <p className="feed__status">Caricamento feed…</p>}
            {error && <p className="feed__error">Errore: {error}</p>}

            {!loading && !error && feed && (
              <>
                <div className="feed__toolbar">
                  <input className="feed__search" type="search" placeholder="Filtra per titolo…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Filtra articoli" />
                  <span className="feed__count">{feed.articles.length} totali</span>
                </div>
                <FeedList articles={feed.articles} query={query} />
              </>
            )}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>Tech Digest</p>
        </div>
      </footer>
    </>
  );
}
