"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/lib/toast";
import { cn, formatPrice } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const FREE_SHIPPING_THRESHOLD = 150;

export default function CartPage() {
  const { lines, subtotal, updateQuantity, removeItem } = useCart();
  const { notify } = useToast();

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 12;
  const total = subtotal + shipping;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  if (lines.length === 0) {
    return (
      <div className="mx-auto grid min-h-[60vh] max-w-7xl place-items-center px-4 py-20 text-center sm:px-6">
        <div>
          <h1 className="font-serif text-4xl">Your bag is empty</h1>
          <p className="mt-3 text-ink-soft">
            Once you add something, it&apos;ll appear here.
          </p>
          <Link
            href="/shop"
            className={buttonVariants({ variant: "primary", size: "lg", className: "mt-8" })}
          >
            Start shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <h1 className="font-serif text-4xl sm:text-5xl">Your bag</h1>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_360px]">
        {/* Line items */}
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {lines.map((line) => (
              <li key={line.id} className="flex gap-5 py-6">
                <Link
                  href={`/product/${line.slug}`}
                  className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden bg-paper-dark sm:w-28"
                >
                  <Image
                    src={line.image}
                    alt={line.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link
                        href={`/product/${line.slug}`}
                        className="font-serif text-lg text-ink hover:text-clay"
                      >
                        {line.name}
                      </Link>
                      <p className="mt-1 text-sm text-ink-soft">
                        {line.color} · Size {line.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(line.id)}
                      aria-label={`Remove ${line.name}`}
                      className="h-fit text-ink-soft transition-colors hover:text-clay"
                    >
                      <X className="size-5" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-end justify-between pt-4">
                    <div className="flex items-center border border-line">
                      <button
                        type="button"
                        onClick={() => updateQuantity(line.id, line.quantity - 1)}
                        className="grid size-9 place-items-center text-ink-soft hover:text-ink"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm">{line.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(line.id, line.quantity + 1)}
                        className="grid size-9 place-items-center text-ink-soft hover:text-ink"
                        aria-label="Increase quantity"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                    <p className="text-ink">{formatPrice(line.price * line.quantity)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <Link
            href="/shop"
            className="mt-6 inline-block text-sm text-ink-soft underline underline-offset-4 hover:text-ink"
          >
            ← Continue shopping
          </Link>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="bg-paper-dark p-6">
            <h2 className="font-serif text-2xl">Order summary</h2>

            {/* Free shipping progress */}
            <div className="mt-6">
              <p className="text-sm text-ink-soft">
                {remaining > 0 ? (
                  <>
                    You&apos;re <span className="text-ink">{formatPrice(remaining)}</span> away
                    from free shipping.
                  </>
                ) : (
                  <span className="text-ink">You&apos;ve unlocked free shipping.</span>
                )}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                <div
                  className={cn("h-full rounded-full bg-clay transition-all duration-500")}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <dl className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
              <div className="flex justify-between">
                <dt className="text-ink-soft">Subtotal</dt>
                <dd className="text-ink">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-soft">Shipping</dt>
                <dd className="text-ink">
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base">
                <dt className="font-medium text-ink">Total</dt>
                <dd className="font-serif text-lg text-ink">{formatPrice(total)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => notify("This is a demo checkout.")}
              className={buttonVariants({
                variant: "primary",
                size: "lg",
                className: "mt-6 w-full",
              })}
            >
              Proceed to checkout
            </button>
            <p className="mt-3 text-center text-xs text-ink-soft">
              Taxes calculated at checkout · Secure payment
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
