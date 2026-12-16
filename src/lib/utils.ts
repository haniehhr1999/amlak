import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function toFaDigits(value: string | number): string {
  const map = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(value).replace(/\d/g, (d) => map[Number(d)]);
}

export function formatToman(amount?: number | null, compact = false): string {
  if (amount == null || Number.isNaN(amount)) return "—";
  if (compact) {
    if (amount >= 1_000_000_000) {
      const n = amount / 1_000_000_000;
      return `${toFaDigits(n.toFixed(n % 1 === 0 ? 0 : 1))} میلیارد تومان`;
    }
    if (amount >= 1_000_000) {
      const n = amount / 1_000_000;
      return `${toFaDigits(n.toFixed(n % 1 === 0 ? 0 : 1))} میلیون تومان`;
    }
  }
  return `${toFaDigits(Math.round(amount).toLocaleString("en-US"))} تومان`;
}

export function parseJsonArray<T = string>(value?: string | null): T[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w\u0600-\u06FF-]+/g, "")
    .replace(/-+/g, "-");
}

export function propertyCode(): string {
  const n = Math.floor(100000 + Math.random() * 900000);
  return `A-${n}`;
}
