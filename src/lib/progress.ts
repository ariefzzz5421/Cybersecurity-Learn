export const PROGRESS_KEY = "completedChapters";
export const PROGRESS_EVENT = "completed-chapters-changed";

export function loadCompleted(): string[] {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function markCompleted(slug: string): string[] {
  const current = loadCompleted();
  if (current.includes(slug)) return current;
  const next = [...current, slug];
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable — progress simply will not persist */
  }
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: next }));
  return next;
}
