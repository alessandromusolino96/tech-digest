export interface Article {
  title: string;
  link: string | null;
  pubDate: string | null;
}

export interface FeedData {
  feedTitle: string | undefined;
  articles: Article[];
}

export interface StaticFile {
  content: Buffer;
  contentType: string;
}

export interface ApiError {
  error: string;
  path?: string;
  details?: unknown;
}

export interface SubscribeSuccess {
  ok: true;
  email: string;
  created: boolean;
}
