"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/lib/toast";
import { cn, formatPrice } from "@/lib/utils";

const badgeStyles: Record<string, string> = {
  "New in": "bg-ink text-paper",
  "Best seller": "bg-paper text-ink",
  Sale: "bg-clay text-paper",
};

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { addItem } = useCart();
  const { notify } = useToast();
  const [wished, setWished] = useState(false);

  const hasHover = product.images.length > 1;

  function toggleWish(e: MouseEvent) {
    e.preventDefault();
    const next = !wished;
    setWished(next);
    notify(next ? "Saved to wishlist" : "Removed from wishlist");
  }

  function quickAdd(e: MouseEvent) {
    e.preventDefault();
    addItem({
      product,
      size: product.sizes[0],
      color: product.colors[0].name,
    });
  }

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-paper-dark">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={cn(
            "object-cover transition-opacity duration-500",
            hasHover && "group-hover:opacity-0",
          )}
        />
        {hasHover && (
          <Image
            src={product.images[1]}
            alt=""
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="scale-105 object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        {/* Badge */}
        {product.badge && (
          <span
            className={cn(
              "absolute left-3 top-3 rounded-full px-3 py-1 text-[0.65rem] font-medium tracking-wide",
              badgeStyles[product.badge] ?? "bg-ink text-paper",
            )}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist */}
        <button
          type="button"
          onClick={toggleWish}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-paper/70 text-ink backdrop-blur transition-colors hover:bg-paper"
        >
          <Heart
            className={cn("size-4 transition-colors", wished && "fill-clay text-clay")}
          />
        </button>

        {/* Quick add */}
        <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={quickAdd}
            className="w-full rounded-full bg-ink/95 py-3 text-xs font-medium tracking-wide text-paper backdrop-blur transition-colors hover:bg-clay"
          >
            Quick add
          </button>
        </div>
      </div>

      {/* Meta */}
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow text-ink-soft/70">{product.category}</p>
          <h3 className="mt-1 text-sm text-ink">{product.name}</h3>
        </div>
        <div className="text-right text-sm">
          {product.compareAt ? (
            <span className="flex items-center gap-2">
              <span className="text-ink-soft/60 line-through">
                {formatPrice(product.compareAt)}
              </span>
              <span className="text-clay">{formatPrice(product.price)}</span>
            </span>
          ) : (
            <span className="text-ink">{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
