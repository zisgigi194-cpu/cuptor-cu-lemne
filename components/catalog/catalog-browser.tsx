"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ProductTile } from "@/components/catalog/product-tile";
import { CATEGORIES, type CategoryId, type Product, TAGS, type TagId, categoryById, fold, listedProducts } from "@/lib/catalog";
import { cn } from "@/lib/utils";

type Taste = "toate" | "sarat" | "dulce";

const SEARCH_TEXT = new Map(
  listedProducts.map((p) => [
    p.slug,
    fold([p.name, p.description, categoryById(p.category).label, ...(p.variants ?? []), ...TAGS.filter((t) => p.tags?.includes(t.id)).map((t) => t.label)].join(" ")),
  ]),
);

/**
 * All products, with the filters a guest reaches for on a phone: a search
 * box, the shelves as chips (sticky while scrolling), sweet or savoury, and
 * a few "with ..." chips. State lives in the URL, so a filtered list can be
 * shared and survives the back button. With no filter on, products are
 * grouped by shelf.
 */
export function CatalogBrowser() {
  const params = useSearchParams();
  const [category, setCategory] = useState<CategoryId | "toate">(() => {
    const c = params.get("categorie");
    return CATEGORIES.some((x) => x.id === c) ? (c as CategoryId) : "toate";
  });
  const [taste, setTaste] = useState<Taste>(() => {
    const t = params.get("gust");
    return t === "sarat" || t === "dulce" ? t : "toate";
  });
  const [tags, setTags] = useState<TagId[]>(() => (params.get("cu")?.split(",") ?? []).filter((t): t is TagId => TAGS.some((x) => x.id === t)));
  const [query, setQuery] = useState(() => params.get("q") ?? "");
  const deferredQuery = useDeferredValue(query);
  const [showTags, setShowTags] = useState(tags.length > 0);
  const top = useRef<HTMLDivElement>(null);

  /* Keep the URL in step, without a navigation. */
  useEffect(() => {
    const next = new URLSearchParams();
    if (category !== "toate") next.set("categorie", category);
    if (taste !== "toate") next.set("gust", taste);
    if (tags.length) next.set("cu", tags.join(","));
    if (query.trim()) next.set("q", query.trim());
    const qs = next.toString();
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    if (url !== `${window.location.pathname}${window.location.search}`) window.history.replaceState(window.history.state, "", url);
  }, [category, taste, tags, query]);

  /* Links like /produse?categorie=baclava from the footer, while already here. */
  const paramCategory = params.get("categorie");
  const [lastParam, setLastParam] = useState(paramCategory);
  if (paramCategory !== lastParam) {
    setLastParam(paramCategory);
    if (CATEGORIES.some((x) => x.id === paramCategory)) setCategory(paramCategory as CategoryId);
  }

  const results = useMemo(() => {
    const words = fold(deferredQuery).split(/\s+/).filter(Boolean);
    return listedProducts.filter((p) => {
      if (category !== "toate" && p.category !== category) return false;
      if (taste !== "toate" && categoryById(p.category).taste !== taste) return false;
      if (tags.some((t) => !p.tags?.includes(t))) return false;
      const text = SEARCH_TEXT.get(p.slug) ?? "";
      return words.every((w) => text.includes(w));
    });
  }, [category, taste, tags, deferredQuery]);

  /* The open card swipes through exactly what is on screen, in screen order. */
  const resultSlugs = useMemo(() => {
    if (!(category === "toate" && !deferredQuery.trim() && tags.length === 0)) return results.map((p) => p.slug);
    return CATEGORIES.flatMap((c) => results.filter((p) => p.category === c.id).map((p) => p.slug));
  }, [results, category, tags, deferredQuery]);

  const visibleCategories = CATEGORIES.filter((c) => taste === "toate" || c.taste === taste);
  const countIn = (id: CategoryId) => listedProducts.filter((p) => p.category === id).length;
  const filtered = category !== "toate" || taste !== "toate" || tags.length > 0 || deferredQuery.trim() !== "";
  const grouped = category === "toate" && !deferredQuery.trim() && tags.length === 0;

  const reset = () => {
    setCategory("toate");
    setTaste("toate");
    setTags([]);
    setQuery("");
  };

  const pickCategory = (id: CategoryId | "toate") => {
    setCategory(id);
    if (id !== "toate" && taste !== "toate" && categoryById(id).taste !== taste) setTaste("toate");
    const y = top.current ? top.current.getBoundingClientRect().top + window.scrollY - 90 : 0;
    if (window.scrollY > y) window.scrollTo({ top: y });
  };

  return (
    <div ref={top}>
      {/* Search + sweet/savoury + more filters */}
      <div className="mx-auto max-w-[88rem] px-4 md:px-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Caută un produs</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-cocoa-soft" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Caută: ciabatta, fistic, baclava..."
              className="input !rounded-full !pl-11"
              enterKeyHint="search"
            />
          </label>
          <div className="flex gap-2">
            <div role="radiogroup" aria-label="Gust" className="flex flex-1 rounded-full bg-paper p-1 ring-1 ring-line sm:flex-none">
              {(
                [
                  ["toate", "Toate"],
                  ["sarat", "Sărate"],
                  ["dulce", "Dulci"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={taste === id}
                  onClick={() => {
                    setTaste(id);
                    if (id !== "toate" && category !== "toate" && categoryById(category).taste !== id) setCategory("toate");
                  }}
                  className={cn("h-10 flex-1 rounded-full px-4 text-sm font-medium transition-colors sm:flex-none", taste === id ? "bg-cocoa text-paper" : "text-cocoa-soft hover:text-cocoa")}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowTags((s) => !s)}
              aria-expanded={showTags}
              className={cn("relative inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-medium ring-1 transition-colors", showTags ? "bg-cocoa text-paper ring-cocoa" : "bg-paper ring-line")}
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              Cu...
              {tags.length ? <span className="grid size-5 place-items-center rounded-full bg-bordeaux text-[0.68rem] text-paper">{tags.length}</span> : null}
            </button>
          </div>
        </div>

        {showTags ? (
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Ingrediente și stil">
            {TAGS.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tags.includes(t.id)}
                onClick={() => setTags((prev) => (prev.includes(t.id) ? prev.filter((x) => x !== t.id) : [...prev, t.id]))}
                className="chip"
              >
                {t.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Shelves: sticky chips */}
      <div className="sticky top-[var(--header-offset,calc(var(--header-h)+0.75rem))] z-30 transition-[top] duration-700 ease-[var(--ease-silk)] mt-4 border-y border-line bg-ivory/92 backdrop-blur-md">
        <div className="mx-auto max-w-[88rem]">
          <div className="flex gap-2 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] md:px-10 [&::-webkit-scrollbar]:hidden" role="radiogroup" aria-label="Categorii">
            <button type="button" role="radio" aria-checked={category === "toate"} onClick={() => pickCategory("toate")} className="chip shrink-0">
              Toate <span className="ml-1.5 opacity-60">{listedProducts.length}</span>
            </button>
            {visibleCategories.map((c) => (
              <button key={c.id} type="button" role="radio" aria-checked={category === c.id} onClick={() => pickCategory(c.id)} className="chip shrink-0 whitespace-nowrap">
                {c.label} <span className="ml-1.5 opacity-60">{countIn(c.id)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[88rem] px-4 pt-5 md:px-10">
        <div className="flex min-h-9 items-center justify-between gap-3 text-sm text-cocoa-soft" aria-live="polite">
          <span>
            {results.length} {results.length === 1 ? "produs" : "produse"}
          </span>
          {filtered ? (
            <button type="button" onClick={reset} className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-medium text-bordeaux hover:bg-cream">
              <X className="size-3.5" aria-hidden="true" />
              Șterge filtrele
            </button>
          ) : null}
        </div>

        {results.length === 0 ? (
          <div className="mt-6 rounded-3xl bg-paper p-10 text-center ring-1 ring-line">
            <p className="t-script text-4xl text-gold">Nimic aici...</p>
            <p className="mt-2 text-cocoa-soft">Încercați alt cuvânt sau ștergeți filtrele.</p>
            <button type="button" onClick={reset} className="btn btn-primary btn-sm mt-5">
              Arată tot
            </button>
          </div>
        ) : grouped ? (
          visibleCategories
            .filter((c) => category === "toate" || c.id === category)
            .map((c, index) => {
              const items = results.filter((p) => p.category === c.id);
              if (!items.length) return null;
              return (
                <section key={c.id} aria-labelledby={`raft-${c.id}`} className="mt-8 first:mt-3">
                  <div className="flex items-baseline justify-between gap-3 border-b border-line pb-2">
                    <h2 id={`raft-${c.id}`} className="t-h3">
                      {c.label} <span className="t-script ml-1 text-[1.4rem] text-gold">{c.accent}</span>
                    </h2>
                    <button type="button" onClick={() => pickCategory(c.id)} className="shrink-0 text-sm text-bordeaux hover:underline">
                      Doar {c.label.toLowerCase()}
                    </button>
                  </div>
                  <Grid items={items} list={resultSlugs} eager={index === 0} />
                </section>
              );
            })
        ) : (
          <>
            {category !== "toate" ? <p className="mt-1 max-w-2xl text-cocoa-soft">{categoryById(category).blurb}</p> : null}
            <Grid items={results} list={resultSlugs} eager />
          </>
        )}
      </div>
    </div>
  );
}

function Grid({ items, list, eager }: { items: readonly Product[]; list: readonly string[]; eager?: boolean }) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
      {items.map((p, i) => (
        <ProductTile key={p.slug} product={p} list={list} priority={eager && i < 4} />
      ))}
    </div>
  );
}
