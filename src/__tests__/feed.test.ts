import { describe, it, expect } from "vitest";
import { formatArticles } from "../feed.js";

describe("formatArticles", () => {
  it("mappa titolo, link e pubDate correttamente", () => {
    const feed = {
      title: "JavaScript Weekly",
      items: [
        {
          title: "Vite 8 released",
          link: "https://example.com/vite-8",
          pubDate: "Tue, 7 Jul 2026 00:00:00 +0000",
        },
      ],
    };

    const result = formatArticles(feed);

    expect(result.feedTitle).toBe("JavaScript Weekly");
    expect(result.articles).toHaveLength(1);
    expect(result.articles[0]).toEqual({
      title: "Vite 8 released",
      link: "https://example.com/vite-8",
      pubDate: "Tue, 7 Jul 2026 00:00:00 +0000",
    });
  });

  it("rispetta il limite di articoli", () => {
    const feed = {
      title: "Test Feed",
      items: [
        {
          title: "Article 1",
          link: "https://example.com/article-1",
          pubDate: "Tue, 7 Jul 2026 00:00:00 +0000",
        },
        {
          title: "Article 2",
          link: "https://example.com/article-2",
          pubDate: "Tue, 7 Jul 2026 00:00:00 +0000",
        },
        {
          title: "Article 3",
          link: "https://example.com/article-3",
          pubDate: "Tue, 7 Jul 2026 00:00:00 +0000",
        },
      ],
    };

    const result = formatArticles(feed, 2);

    expect(result.articles).toHaveLength(2);
    expect(result.articles[0].title).toBe("Article 1");
    expect(result.articles[1].title).toBe("Article 2");
  });

  it("usa fallback quanto title/link/pubDate mancano", () => {
    const feed = {
      title: "Test Feed",
      items: [{}],
    };

    const result = formatArticles(feed);

    expect(result.articles[0]).toEqual({
      title: "Titolo non disponibile",
      link: null,
      pubDate: null,
    });
  });

  it("gestice items mancanti con array vuoto", () => {
    const feed = { title: "Empty Feed" };

    const result = formatArticles(feed);

    expect(result.feedTitle).toBe("Empty Feed");
    expect(result.articles).toEqual([]);
  });
});
