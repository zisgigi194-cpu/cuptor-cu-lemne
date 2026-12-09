/** Joins class names, skipping falsy ones. */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** ISO date (yyyy-mm-dd) `days` from now, for date inputs' `min`. */
export function isoDateFromToday(days: number) {
  return new Date(Date.now() + days * 864e5).toISOString().slice(0, 10);
}
