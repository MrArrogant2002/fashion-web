"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/lib/toast";
import { formatPrice } from "@/lib/utils";
import { buttonVariants } from "./ui/button";

export function CartDrawer() {
  const { lines, subtotal, isOpen, closeCart, updateQuantity, removeItem } = useCart();
  const { notify } = useToast();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[55] bg-ink/40 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[56] flex w-full max-w-md flex-col bg-paper"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="flex items-center gap-2 font-serif text-xl">
                Your Bag
                <span className="text-sm text-ink-soft">({lines.length})</span>
              </h2>
              <button type="button" onClick={closeCart} aria-label="Close cart">
                <X className="size-5" />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <ShoppingBag className="size-10 text-ink-soft/50" strokeWidth={1} />
                <p className="text-ink-soft">Your bag is empty.</p>
                <Link
                  href="/shop"
                  onClick={closeCart}
                  className={buttonVariants({ variant: "primary", size: "md" })}
                >
                  Start shopping
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {lines.map((line) => (
                    <li key={line.id} className="flex gap-4 py-5">
                      <Link
                        href={`/product/${line.slug}`}
                        onClick={closeCart}
                        className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden bg-paper-dark"
                      >
                        <Image
                          src={line.image}
                          alt={line.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between gap-2">
                          <p className="text-sm text-ink">{line.name}</p>
                          <button
                            type="button"
                            onClick={() => removeItem(line.id)}
                            aria-label={`Remove ${line.name}`}
                            className="text-ink-soft transition-colors hover:text-clay"
                          >
                            <X className="size-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-ink-soft">
                          {line.color} · {line.size}
                        </p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center border border-line">
                            <button
                              type="button"
                              onClick={() => updateQuantity(line.id, line.quantity - 1)}
                              className="grid size-8 place-items-center text-ink-soft transition-colors hover:text-ink"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="size-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm">{line.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(line.id, line.quantity + 1)}
                              className="grid size-8 place-items-center text-ink-soft transition-colors hover:text-ink"
                              aria-label="Increase quantity"
                            >
                              <Plus className="size-3.5" />
                            </button>
                          </div>
                          <p className="text-sm text-ink">
                            {formatPrice(line.price * line.quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-line px-6 py-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink-soft">Subtotal</span>
                    <span className="font-serif text-lg text-ink">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">
                    Shipping &amp; taxes calculated at checkout.
                  </p>
                  <button
                    type="button"
                    onClick={() => notify("This is a demo checkout.")}
                    className={buttonVariants({
                      variant: "primary",
                      size: "lg",
                      className: "mt-5 w-full",
                    })}
                  >
                    Checkout
                  </button>
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className={buttonVariants({
                      variant: "ghost",
                      size: "md",
                      className: "mt-1 w-full",
                    })}
                  >
                    View full bag
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
