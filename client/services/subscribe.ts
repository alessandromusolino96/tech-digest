import type { NewsletterFormValues } from "../schemas/newsletter";

export async function subscribeNewsletter(data: NewsletterFormValues): Promise<{ ok: true; email: string; created: boolean }> {
  const response = await fetch("/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(data),
  });

  const payload = (await response.json()) as {
    ok?: true;
    email?: string;
    created?: boolean;
    error?: string;
  };

  if (!response.ok) {
    throw new Error(payload.error ?? `HTTP ${response.status}`);
  }

  return {
    ok: true,
    email: payload.email ?? data.email,
    created: payload.created ?? true,
  };
}
