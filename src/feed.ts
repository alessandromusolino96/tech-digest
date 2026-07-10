import Parser from "rss-parser";
import type { FeedData } from "./types.js";

export const FEED_URL = "https://javascriptweekly.com/rss/1g2a3k4l";

const parser = new Parser();

export async function fetchFeed(url: string = FEED_URL) {
  const feed = await parser.parseURL(url);
  return feed;
}

export function formatArticles(feed: { title?: string; items?: Array<{ title?: string; link?: string; pubDate?: string }> }, limit: number = 10): FeedData {
  const { title, items = [] } = feed;

  return {
    feedTitle: title,
    articles: items.slice(0, limit).map(({ title: articleTitle, link, pubDate }) => ({
      title: articleTitle ?? "Titolo non disponibile",
      link: link ?? null,
      pubDate: pubDate ?? null,
    })),
  };
}
