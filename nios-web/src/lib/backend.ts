export const BACKEND_URL =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://localhost:4100";

export async function fetchFromBackend<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${BACKEND_URL}${path}`, { cache: "no-store" });
    if (!res.ok) return fallback;
    const json = await res.json();
    return (json?.data ?? json ?? fallback) as T;
  } catch {
    return fallback;
  }
}
