export interface Article {
  title: string;
  link: string | null;
  pubDate: string | null;
}

export interface FeedData {
  feedTitle: string | undefined;
  articles: Article[];
}

export type Theme = "dark" | "light";
