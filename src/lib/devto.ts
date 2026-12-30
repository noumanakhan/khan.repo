export const DEVTO_USERNAME = "noumanakhan";

export interface DevtoPost {
  id: number;
  title: string;
  description: string | null;
  slug: string;
  cover_image: string | null;
  readable_publish_date: string;
  reading_time_minutes: number;
  body_html?: string;
}

function isDevtoPost(value: unknown): value is DevtoPost {
  if (typeof value !== "object" || value === null) return false;

  const post = value as Record<string, unknown>;
  return (
    typeof post.id === "number" &&
    typeof post.title === "string" &&
    typeof post.slug === "string" &&
    (typeof post.description === "string" || post.description === null) &&
    (typeof post.cover_image === "string" || post.cover_image === null) &&
    typeof post.readable_publish_date === "string" &&
    typeof post.reading_time_minutes === "number" &&
    (post.body_html === undefined || typeof post.body_html === "string")
  );
}

async function fetchDevto(url: string): Promise<unknown> {
  try {
    const response = await fetch(url, { next: { revalidate: 60 } });
    if (!response.ok) {
      console.error(`Dev.to API returned ${response.status} for ${url}`);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error(`Failed to fetch Dev.to content from ${url}`, error);
    return null;
  }
}

export async function getAllDevtoPosts(): Promise<DevtoPost[]> {
  const result = await fetchDevto(
    `https://dev.to/api/articles?username=${DEVTO_USERNAME}&per_page=100`,
  );
  if (!Array.isArray(result)) return [];

  return result.filter(isDevtoPost);
}

export async function getDevtoPostBySlug(
  slug: string,
): Promise<DevtoPost | null> {
  const result = await fetchDevto(
    `https://dev.to/api/articles/${DEVTO_USERNAME}/${encodeURIComponent(slug)}`,
  );
  return isDevtoPost(result) ? result : null;
}
