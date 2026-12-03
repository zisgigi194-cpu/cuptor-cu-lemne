/** Joins class names, skipping falsy ones. */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** Prices are kept in bani (1 leu = 100 bani) so sums never drift. */
export function lei(bani: number) {
  const value = bani / 100;
  const text = Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/0$/, "").replace(".", ",");
  return `${text} lei`;
}

/** ISO date (yyyy-mm-dd) `days` from now, for date inputs' `min`. */
export function isoDateFromToday(days: number) {
  return new Date(Date.now() + days * 864e5).toISOString().slice(0, 10);
}
