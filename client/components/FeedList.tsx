import { memo } from "react";
import type { Article } from "../types";

interface FeedListProps {
  articles: Article[];
  query: string;
}

export const FeedList = memo(function FeedList({ articles, query }: FeedListProps) {
  const normalized = query.trim().toLowerCase();

  const filtered = normalized ? articles.filter((article) => article.title.toLowerCase().includes(normalized)) : articles;

  if (filtered.length === 0) {
    return <p className="feed__status">Nessun articolo trovato</p>;
  }

  return (
    <ul className="feed__list">
      {filtered.map((article) => (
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
  );
});
