import { useEffect, useState } from "react";

interface Article {
  title: string;
  link: string | null;
  pubDate: string | null;
}

interface FeedData {
  feedTitle: string | undefined;
  articles: Article[];
}

export default function App() {
  const [feed, setFeed] = useState<FeedData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <p className="hero__eyebrow">Frontend trends, ogni giorno</p>
            <h1>Trend Feed</h1>
            <p className="hero__subtitle">
              Dashboard React che legge gli articoli da <code>/api/feed</code>.
            </p>
          </div>
        </section>

        <section id="feed" className="feed">
          <div className="container">
            <h2>{feed?.feedTitle ?? "Ultimi articoli"}</h2>

            {loading && <p className="feed__status">Caricamento feed…</p>}
            {error && <p className="feed__error">Errore: {error}</p>}
            {!loading && !error && feed && (
              <ul className="feed__list">
                {feed.articles.map((article) => (
                  <li key={article.link ?? article.title} className="feed__item">
                    {article.link ? (
                      <a href={article.link} target="_blank" rel="noopener noreferrer">
                        {article.title}
                      </a>
                    ) : (
                      <span>{article.title}</span>
                    )}
                    {article.pubDate && (
                      <time className="feed__date" dateTime={article.pubDate}>
                        {article.pubDate}
                      </time>
                    )}
                  </li>
                ))}
              </ul>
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
