import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FeedList } from "../components/FeedList";
import { fetchFeed } from "../services/feed";

export function FeedPage() {
  const [query, setQuery] = useState("");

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
    <main>
      <section className="feed">
        <div className="container">
          <h1>{feed?.feedTitle ?? "Ultimi articoli"}</h1>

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
  );
}
