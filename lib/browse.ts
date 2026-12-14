/*
 * The list a product card was opened from (the filtered shop, a shelf on the
 * home page, the bestsellers). The card swipes left and right through it.
 * Kept in sessionStorage so it survives the modal's own navigations.
 */

const KEY = "browse-list";

export function rememberList(slugs: readonly string[]) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(slugs));
  } catch {
    /* Private mode or full storage: the card falls back to its shelf. */
  }
}

/** The stored list as raw text: a stable snapshot for useSyncExternalStore. */
export function readListRaw(): string {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

export function parseList(raw: string): string[] {
  try {
    const list: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter((s): s is string => typeof s === "string") : [];
  } catch {
    return [];
  }
}
