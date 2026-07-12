"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import type { ProductCategory } from "@/lib/types";
import { ProductCard } from "@/components/product-card";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "newest";

const SORTS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

const SIZE_FILTERS = ["XS", "S", "M", "L", "XL"];

function isCategory(value: string | null): value is ProductCategory {
  return value !== null && (CATEGORIES as string[]).includes(value);
}

export function ShopClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");

  const [category, setCategory] = useState<ProductCategory | "All">(
    isCategory(initialCategory) ? initialCategory : "All",
  );
  const [sizes, setSizes] = useState<string[]>([]);
  const [sort, setSort] = useState<SortKey>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const products = useMemo(() => {
    let list = PRODUCTS.filter((p) => category === "All" || p.category === category);
    if (sizes.length > 0) {
      list = list.filter((p) => p.sizes.some((s) => sizes.includes(s)));
    }
    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "newest":
        return [...list].sort((a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false));
      default:
        return list;
    }
  }, [category, sizes, sort]);

  function toggleSize(size: string) {
    setSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  }

  function reset() {
    setCategory("All");
    setSizes([]);
    setSort("featured");
  }

  const filters = (
    <div className="space-y-8">
      <div>
        <h3 className="eyebrow text-ink">Category</h3>
        <ul className="mt-4 space-y-1">
          {(["All", ...CATEGORIES] as const).map((cat) => (
            <li key={cat}>
              <button
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "text-sm transition-colors",
                  category === cat ? "text-ink underline underline-offset-4" : "text-ink-soft hover:text-ink",
                )}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="eyebrow text-ink">Size</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {SIZE_FILTERS.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => toggleSize(size)}
              className={cn(
                "grid h-9 min-w-9 place-items-center rounded-full border px-3 text-xs transition-colors",
                sizes.includes(size)
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-ink-soft hover:border-ink hover:text-ink",
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={reset}
        className="text-sm text-ink-soft underline underline-offset-4 hover:text-ink"
      >
        Clear all
      </button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <header className="border-b border-line pb-8">
        <p className="eyebrow text-clay">
          {category === "All" ? "All pieces" : category}
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl">Shop the collection</h1>
        <p className="mt-3 text-sm text-ink-soft">
          Natural fibres, made in small batches to last.
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr]">
        {/* Sidebar (desktop) */}
        <aside className="hidden lg:block">{filters}</aside>

        {/* Main */}
        <div>
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-4 pb-6">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 text-sm text-ink lg:hidden"
            >
              <SlidersHorizontal className="size-4" />
              Filters
            </button>
            <p className="hidden text-sm text-ink-soft lg:block">
              {products.length} {products.length === 1 ? "piece" : "pieces"}
            </p>
            <label className="flex items-center gap-2 text-sm">
              <span className="text-ink-soft">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="cursor-pointer border-b border-ink/30 bg-transparent py-1 pr-6 text-ink focus:outline-none"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {products.length === 0 ? (
            <div className="grid place-items-center py-24 text-center">
              <p className="text-ink-soft">No pieces match these filters.</p>
              <button
                type="button"
                onClick={reset}
                className="mt-3 text-sm text-ink underline underline-offset-4"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">
              {products.map((product, i) => (
                <ProductCard key={product.slug} product={product} priority={i < 3} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter panel */}
      {filtersOpen && (
        <div className="fixed inset-0 z-[55] lg:hidden">
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={() => setFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-[82%] max-w-xs flex-col bg-paper p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl">Filters</h2>
              <button type="button" onClick={() => setFiltersOpen(false)} aria-label="Close filters">
                <X className="size-5" />
              </button>
            </div>
            <div className="mt-8 flex-1 overflow-y-auto">{filters}</div>
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="mt-6 h-11 rounded-full bg-ink text-sm text-paper"
            >
              Show {products.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
