import { mkdir, readFile, writeFile } from "node:fs/promises";
import type { IncomingMessage } from "node:http";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const DATA_DIR = join(__dirname, "..", "data");
const SUBSCRIBERS_FILE = join(DATA_DIR, "subscribers.json");

interface Subscriber {
  name: string;
  email: string;
  createdAt: string;
}

export async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];

  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }

  const raw = Buffer.concat(chunks).toString("utf-8");

  if (!raw.trim()) {
    throw new Error("Body vuoto");
  }

  return JSON.parse(raw) as unknown;
}

async function readSubscribers(): Promise<Subscriber[]> {
  try {
    const content = await readFile(SUBSCRIBERS_FILE, "utf-8");
    return JSON.parse(content) as Subscriber[];
  } catch (error) {
    return [];
  }
}

export async function saveSubscriber(data: { name: string; email: string }): Promise<{ created: boolean }> {
  await mkdir(DATA_DIR, { recursive: true });

  const subscribers = await readSubscribers();
  const email = data.email.toLowerCase();
  const exists = subscribers.some((item) => item.email === email);

  if (exists) {
    return { created: false };
  }

  subscribers.push({
    name: data.name,
    email,
    createdAt: new Date().toISOString(),
  });

  await writeFile(SUBSCRIBERS_FILE, JSON.stringify(subscribers, null, 2), "utf-8");
  return { created: true };
}
