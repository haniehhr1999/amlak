export const VISITOR_KEY = "amlak_visitor_id";
export const COMPARE_KEY = "amlak_compare";

export function getVisitorId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem(VISITOR_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, id);
  }
  return id;
}

export function getCompareIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(COMPARE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function setCompareIds(ids: string[]) {
  localStorage.setItem(COMPARE_KEY, JSON.stringify(ids.slice(0, 3)));
}

export function toggleCompare(id: string): string[] {
  const current = getCompareIds();
  let next: string[];
  if (current.includes(id)) {
    next = current.filter((x) => x !== id);
  } else if (current.length >= 3) {
    next = [...current.slice(1), id];
  } else {
    next = [...current, id];
  }
  setCompareIds(next);
  return next;
}