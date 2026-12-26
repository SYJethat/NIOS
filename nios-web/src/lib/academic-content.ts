import { fetchFromBackend } from "@/lib/backend";

interface AcademicPageRecord {
  content_json?: string | Record<string, unknown>;
}

export async function getAcademicContent<T extends object>(slug: string, fallback: T): Promise<T> {
  const response = await fetchFromBackend<{ items?: AcademicPageRecord[] }>(
    `/api/pages/academics?slug=${encodeURIComponent(slug)}`,
    { items: [] }
  );
  const raw = response.items?.[0]?.content_json;
  if (!raw) return fallback;
  try {
    const content: unknown = typeof raw === "string" ? JSON.parse(raw) : raw;
    return content && typeof content === "object" && !Array.isArray(content)
      ? { ...fallback, ...content } as T
      : fallback;
  } catch {
    return fallback;
  }
}
