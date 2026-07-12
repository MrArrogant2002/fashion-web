"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "New In", href: "/shop" },
  { label: "Outerwear", href: "/shop?category=Outerwear" },
  { label: "Knitwear", href: "/shop?category=Knitwear" },
  { label: "Dresses", href: "/shop?category=Dresses" },
  { label: "About", href: "/#story" },
];

const ANNOUNCEMENTS = [
  "Complimentary shipping on orders over $150",
  "New arrivals — the Autumn edit is here",
  "30-day easy returns, always",
];

export function Navbar() {
  const { count, openCart } = useCart();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [announceIndex, setAnnounceIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = window.setInterval(
      () => setAnnounceIndex((i) => (i + 1) % ANNOUNCEMENTS.length),
      4000,
    );
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-ink text-paper">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-center overflow-hidden px-4 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={announceIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="eyebrow text-[0.65rem] text-paper/90"
            >
              {ANNOUNCEMENTS[announceIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "border-b transition-colors duration-300",
          scrolled
            ? "border-line bg-paper/85 backdrop-blur-md"
            : "border-transparent bg-paper",
        )}
      >
        <nav className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
          {/* Left: desktop links / mobile menu button */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
            <ul className="hidden items-center gap-6 lg:flex">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "text-sm text-ink-soft transition-colors hover:text-ink",
                      pathname === link.href && "text-ink",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Center: wordmark */}
          <Link
            href="/"
            className="justify-self-center font-serif text-2xl tracking-[0.3em] text-ink sm:text-[1.6rem]"
            aria-label="VERAINE home"
          >
            VERAINE
          </Link>

          {/* Right: actions */}
          <div className="flex items-center justify-end gap-4 sm:gap-5">
            <Link
              href="/shop"
              aria-label="Search the store"
              className="hidden text-ink-soft transition-colors hover:text-ink sm:block"
            >
              <Search className="size-5" />
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative text-ink-soft transition-colors hover:text-ink"
              aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
            >
              <ShoppingBag className="size-5" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-2 -top-2 flex size-4.5 min-w-4.5 items-center justify-center rounded-full bg-clay px-1 text-[0.6rem] font-semibold text-paper"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-50 flex w-[82%] max-w-sm flex-col bg-paper p-6 lg:hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-xl tracking-[0.3em]">VERAINE</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </button>
              </div>
              <ul className="mt-10 flex flex-col gap-1">
                {LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block border-b border-line py-4 font-serif text-2xl text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-auto text-sm text-ink-soft">
                Complimentary shipping over $150
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
