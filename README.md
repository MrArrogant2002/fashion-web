# VERAINE — Fashion E-commerce (UI/UX Concept)

A polished, responsive storefront for a fictional modern fashion house, built as a
portfolio piece to demonstrate **UI/UX design + front-end engineering** for
prospective clients and employers.

> **This is a concept.** VERAINE is not a real brand. The store is fully
> interactive but front-end only — there is no backend, and "checkout" is a demo.

**Designed & built by Rapolu Eswara Balu.**

---

## ✨ Highlights

- **Editorial visual language** — warm paper palette, Fraunces serif display over
  Inter, generous whitespace, considered motion.
- **Full shopping flow** — Home → Shop (PLP) → Product (PDP) → Cart.
- **Persistent cart** with a slide-out drawer, quantity controls and
  `localStorage` persistence across reloads.
- **Filtering & sorting** — category + size filters and 4 sort orders on the
  shop page, with a mobile filter drawer.
- **Rich PDP** — image gallery, colour & size selectors, quantity stepper,
  collapsible details, related products.
- **Micro-interactions** — hover image-swap, quick-add, wishlist toggles, scroll
  reveals, animated toasts, a rotating announcement bar and a marquee.
- **Accessible & responsive** — semantic markup, keyboard focus states, ARIA
  labels, and layouts tuned from mobile to desktop.
- **SEO ready** — per-route metadata, Open Graph tags, static generation.

## 🧱 Tech stack

| Concern      | Choice                                             |
| ------------ | -------------------------------------------------- |
| Framework    | Next.js 16 (App Router, Turbopack, RSC)            |
| Language     | TypeScript                                         |
| Styling      | Tailwind CSS v4 (CSS-first `@theme` tokens)        |
| Animation    | Framer Motion                                      |
| Icons        | lucide-react                                       |
| Imagery      | Unsplash CDN via `next/image`                      |
| State        | React Context (cart + toasts)                      |

## 🚀 Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static export of all routes)
```

Requires Node.js 20.9+.

## ☁️ Deploy to Vercel (free)

1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. **Important:** this app lives in a subfolder. Set **Root Directory** to
   `UIandUX/proj1`.
4. Framework preset auto-detects **Next.js**. Leave build/output defaults.
5. Deploy. Vercel gives you a free `*.vercel.app` URL with HTTPS.

> No environment variables are required.

**Live demo:** _add your Vercel URL here after deploying._

## 📁 Structure

```
src/
├─ app/
│  ├─ layout.tsx            # fonts, providers, nav/footer/cart chrome
│  ├─ page.tsx              # Home
│  ├─ shop/                 # PLP (server shell + client filters)
│  ├─ product/[slug]/       # PDP (static params + client detail)
│  ├─ cart/                 # Full cart page
│  └─ not-found.tsx
├─ components/              # navbar, footer, cart drawer, product card, …
└─ lib/                     # products data, cart context, toasts, utils
```

## 🖼️ Image credits

Photography from [Unsplash](https://unsplash.com) under the Unsplash License,
used here for demonstration only.

---

### Like this design?

I design and build storefronts, landing pages and web apps like this one,
end-to-end. **[balu123456sbb@gmail.com](mailto:balu123456sbb@gmail.com)**
