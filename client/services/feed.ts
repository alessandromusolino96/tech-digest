import type { FeedData } from "../types";

export async function fetchFeed(): Promise<FeedData> {
  const response = await fetch("/api/feed");

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json() as Promise<FeedData>;
}
