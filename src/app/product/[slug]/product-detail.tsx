"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Minus, Plus, Truck } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/lib/toast";
import { cn, formatPrice } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { notify } = useToast();

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0].name);
  const [quantity, setQuantity] = useState(1);
  const [wished, setWished] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>("details");

  const sections = [
    { id: "details", label: "Details & care", body: product.details },
    {
      id: "shipping",
      label: "Shipping & returns",
      body: [
        "Complimentary carbon-neutral shipping over $150.",
        "Dispatched within 1–2 business days.",
        "Free 30-day returns on unworn items.",
      ],
    },
  ];

  function handleAdd() {
    addItem({ product, size, color, quantity });
  }

  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Gallery */}
      <div>
        <div className="relative aspect-[3/4] overflow-hidden bg-paper-dark">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                priority
                quality={90}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-[0.65rem] font-medium text-paper">
              {product.badge}
            </span>
          )}
        </div>

        {product.images.length > 1 && (
          <div className="mt-4 flex gap-4">
            {product.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveImage(i)}
                aria-label={`View image ${i + 1}`}
                className={cn(
                  "relative aspect-[3/4] w-20 overflow-hidden bg-paper-dark ring-1 transition-all",
                  activeImage === i ? "ring-ink" : "ring-transparent hover:ring-line",
                )}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow text-clay">{product.category}</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight">{product.name}</h1>

        <div className="mt-4 flex items-center gap-3">
          {product.compareAt && (
            <span className="text-lg text-ink-soft/60 line-through">
              {formatPrice(product.compareAt)}
            </span>
          )}
          <span
            className={cn(
              "text-lg",
              product.compareAt ? "text-clay" : "text-ink",
            )}
          >
            {formatPrice(product.price)}
          </span>
        </div>

        <p className="mt-6 max-w-prose leading-relaxed text-ink-soft">
          {product.description}
        </p>

        {/* Color */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <span className="eyebrow text-ink">Colour</span>
            <span className="text-sm text-ink-soft">{color}</span>
          </div>
          <div className="mt-3 flex gap-3">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setColor(c.name)}
                aria-label={c.name}
                title={c.name}
                className={cn(
                  "size-8 rounded-full ring-1 ring-offset-2 ring-offset-paper transition-all",
                  color === c.name ? "ring-ink" : "ring-line hover:ring-ink-soft",
                )}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        {/* Size */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <span className="eyebrow text-ink">Size</span>
            <button
              type="button"
              onClick={() => notify("Size guide coming soon.")}
              className="text-sm text-ink-soft underline underline-offset-4 hover:text-ink"
            >
              Size guide
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={cn(
                  "grid h-11 min-w-11 place-items-center rounded-full border px-4 text-sm transition-colors",
                  size === s
                    ? "border-ink bg-ink text-paper"
                    : "border-line text-ink hover:border-ink",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity + add */}
        <div className="mt-8 flex items-stretch gap-3">
          <div className="flex items-center rounded-full border border-line">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="grid size-11 place-items-center text-ink-soft hover:text-ink"
              aria-label="Decrease quantity"
            >
              <Minus className="size-4" />
            </button>
            <span className="w-8 text-center text-sm">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="grid size-11 place-items-center text-ink-soft hover:text-ink"
              aria-label="Increase quantity"
            >
              <Plus className="size-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className={buttonVariants({ variant: "primary", size: "lg", className: "flex-1" })}
          >
            Add to bag — {formatPrice(product.price * quantity)}
          </button>
          <button
            type="button"
            onClick={() => {
              setWished((w) => !w);
              notify(wished ? "Removed from wishlist" : "Saved to wishlist");
            }}
            aria-label="Add to wishlist"
            className="grid size-[3.25rem] place-items-center rounded-full border border-ink/70 transition-colors hover:bg-ink hover:text-paper"
          >
            <Heart className={cn("size-5", wished && "fill-clay text-clay")} />
          </button>
        </div>

        <p className="mt-4 flex items-center gap-2 text-sm text-ink-soft">
          <Truck className="size-4" />
          Free carbon-neutral shipping over $150
        </p>

        {/* Accordion */}
        <div className="mt-10 border-t border-line">
          {sections.map((section) => {
            const open = openSection === section.id;
            return (
              <div key={section.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenSection(open ? null : section.id)}
                  className="flex w-full items-center justify-between py-4 text-left"
                  aria-expanded={open}
                >
                  <span className="text-sm font-medium text-ink">{section.label}</span>
                  <Plus
                    className={cn(
                      "size-4 text-ink-soft transition-transform",
                      open && "rotate-45",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden text-sm text-ink-soft"
                    >
                      <div className="space-y-2 pb-5">
                        {section.body.map((line) => (
                          <li key={line} className="list-inside list-disc marker:text-clay">
                            {line}
                          </li>
                        ))}
                      </div>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
