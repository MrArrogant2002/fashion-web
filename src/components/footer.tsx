import Link from "next/link";
import { NewsletterForm } from "./newsletter-form";

const COLUMNS = [
  {
    heading: "Shop",
    links: [
      { label: "New In", href: "/shop" },
      { label: "Outerwear", href: "/shop?category=Outerwear" },
      { label: "Knitwear", href: "/shop?category=Knitwear" },
      { label: "Dresses", href: "/shop?category=Dresses" },
    ],
  },
  {
    heading: "Client Care",
    links: [
      { label: "Shipping & Returns", href: "/shop" },
      { label: "Size Guide", href: "/shop" },
      { label: "Care & Repair", href: "/shop" },
      { label: "Contact", href: "/shop" },
    ],
  },
  {
    heading: "House",
    links: [
      { label: "Our Story", href: "/#story" },
      { label: "Materials", href: "/#story" },
      { label: "Responsibility", href: "/#story" },
      { label: "Stores", href: "/#story" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper-dark">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand + newsletter */}
          <div>
            <p className="font-serif text-3xl tracking-[0.28em]">VERAINE</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              Considered clothing for a slower wardrobe. Join the list for early
              access to new arrivals and private sales.
            </p>
            <div className="mt-6">
              <NewsletterForm />
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="eyebrow text-ink">{col.heading}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ink-soft transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VERAINE. A concept store.</p>
          <p>
            Designed &amp; built by{" "}
            <span className="font-medium text-ink">Rapolu Eswara Balu</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
