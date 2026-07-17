import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchFeed } from "./services/feed";
import { FeedList } from "./components/FeedList";
import { useTheme } from "./context/ThemeContext";

export default function App() {
  const [query, setQuery] = useState("");
  const { theme, toggleTheme } = useTheme();

  const {
    data: feed,
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["feed"],
    queryFn: fetchFeed,
  });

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

            {isPending && <p className="feed__status">Caricamento feed…</p>}
            {isError && <p className="feed__error">Errore: {error instanceof Error ? error.message : "sconosciuto"}</p>}

            {feed && (
              <>
                <div className="feed__toolbar">
                  <input className="feed__search" type="search" placeholder="Filtra per titolo…" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Filtra articoli" />
                  <span className="feed__count">{feed.articles.length} totali</span>
                  <button type="button" className="feed__refresh" onClick={() => refetch()} disabled={isFetching}>
                    {isFetching ? "Aggiorno…" : "Ricarica"}
                  </button>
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
