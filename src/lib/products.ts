import type { Product, ProductCategory } from "./types";

/** Build an optimized Unsplash source URL. next/image re-optimizes downstream. */
export function unsplash(id: string, w = 1200): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
}

export const CATEGORIES: ProductCategory[] = [
  "Outerwear",
  "Knitwear",
  "Dresses",
  "Tops",
  "Trousers",
  "Accessories",
];

const NEUTRALS = {
  camel: { name: "Camel", hex: "#b08d63" },
  ivory: { name: "Ivory", hex: "#efe9df" },
  charcoal: { name: "Charcoal", hex: "#39373a" },
  black: { name: "Black", hex: "#1b1a17" },
  clay: { name: "Clay", hex: "#a9603f" },
  sage: { name: "Sage", hex: "#8b9080" },
  stone: { name: "Stone", hex: "#c7bdb0" },
} as const;

export const PRODUCTS: Product[] = [
  {
    slug: "camel-overcoat",
    name: "The Camel Overcoat",
    price: 480,
    category: "Outerwear",
    colors: [NEUTRALS.camel, NEUTRALS.charcoal, NEUTRALS.black],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [unsplash("1434389677669-e08b4cac3105"), unsplash("1490481651871-ab68de25d43d")],
    description:
      "A double-faced wool overcoat cut to an unhurried, relaxed silhouette. Fully lined, with a concealed placket and a collar that stands or folds.",
    details: [
      "80% virgin wool, 20% cashmere",
      "Relaxed drop-shoulder fit",
      "Horn buttons, welt pockets",
      "Dry clean only — made in Portugal",
    ],
    isNew: true,
    badge: "New in",
  },
  {
    slug: "merino-turtleneck",
    name: "Merino Rib Turtleneck",
    price: 145,
    category: "Knitwear",
    colors: [NEUTRALS.ivory, NEUTRALS.charcoal, NEUTRALS.clay],
    sizes: ["XS", "S", "M", "L"],
    images: [unsplash("1515886657613-9f3515b0c78f"), unsplash("1539109136881-3be0616acf4b")],
    description:
      "Fine-gauge merino knitted to a second-skin rib. Warm without weight, it layers cleanly under tailoring or stands on its own.",
    details: [
      "100% extra-fine merino wool",
      "Slim, body-skimming fit",
      "Ribbed collar, cuffs and hem",
      "Machine wash cold, lay flat to dry",
    ],
    badge: "Best seller",
  },
  {
    slug: "silk-slip-dress",
    name: "Bias Silk Slip Dress",
    price: 265,
    category: "Dresses",
    colors: [NEUTRALS.stone, NEUTRALS.black, NEUTRALS.sage],
    sizes: ["XS", "S", "M", "L"],
    images: [unsplash("1485462537746-965f33f7f6a7"), unsplash("1479064555552-3ef4979f8908")],
    description:
      "Cut on the bias so it moves with you, this floor-grazing slip is finished with adjustable straps and a softly cowled neck.",
    details: [
      "100% sandwashed silk",
      "Adjustable spaghetti straps",
      "Bias cut, midi length",
      "Hand wash cold — made in Italy",
    ],
    isNew: true,
  },
  {
    slug: "poplin-shirt",
    name: "Oversized Poplin Shirt",
    price: 130,
    category: "Tops",
    colors: [NEUTRALS.ivory, NEUTRALS.charcoal],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [unsplash("1521572163474-6864f9cf17ab"), unsplash("1521223890158-f9f7c3d5d504")],
    description:
      "A crisp cotton poplin shirt with a dropped shoulder and a longline hem. Wear it buttoned, open, or knotted.",
    details: [
      "100% organic cotton poplin",
      "Oversized, boxy fit",
      "Mother-of-pearl buttons",
      "Machine wash cold",
    ],
  },
  {
    slug: "wool-trousers",
    name: "Tailored Wool Trousers",
    price: 210,
    category: "Trousers",
    colors: [NEUTRALS.charcoal, NEUTRALS.camel, NEUTRALS.black],
    sizes: ["24", "25", "26", "27", "28", "30"],
    images: [unsplash("1512436991641-6745cdb1723f"), unsplash("1594633312681-425c7b97ccd1")],
    description:
      "High-waisted and pressed to a clean pleat, these wide-leg trousers fall to a full break for an effortless line.",
    details: [
      "Wool-blend suiting",
      "High rise, wide leg",
      "Front pleats, side pockets",
      "Dry clean only",
    ],
    badge: "Best seller",
  },
  {
    slug: "cashmere-cardigan",
    name: "Cashmere Boyfriend Cardigan",
    price: 320,
    compareAt: 380,
    category: "Knitwear",
    colors: [NEUTRALS.stone, NEUTRALS.ivory, NEUTRALS.sage],
    sizes: ["XS", "S", "M", "L"],
    images: [unsplash("1503342217505-b0a15ec3261c"), unsplash("1495121605193-b116b5b9c5fe")],
    description:
      "A grandpa-cut cardigan in pure cashmere, deliberately roomy with a ribbed placket and real horn buttons.",
    details: [
      "100% grade-A Mongolian cashmere",
      "Relaxed boyfriend fit",
      "Horn buttons",
      "Hand wash or dry clean",
    ],
    badge: "Sale",
  },
  {
    slug: "leather-tote",
    name: "Structured Leather Tote",
    price: 390,
    category: "Accessories",
    colors: [NEUTRALS.camel, NEUTRALS.black],
    sizes: ["One size"],
    images: [unsplash("1483985988355-763728e1935b"), unsplash("1550639525-c97d455acf70")],
    description:
      "A day-to-night tote in vegetable-tanned leather that softens beautifully with wear. Fits a 15-inch laptop with room to spare.",
    details: [
      "Full-grain vegetable-tanned leather",
      "Suede-lined interior",
      "Magnetic closure, inner zip pocket",
      "Made in Spain",
    ],
    isNew: true,
  },
  {
    slug: "pleated-midi-dress",
    name: "Pleated Midi Dress",
    price: 245,
    category: "Dresses",
    colors: [NEUTRALS.sage, NEUTRALS.black, NEUTRALS.clay],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [unsplash("1519415943484-9fa1873496d4"), unsplash("1544022613-e87ca75a784a")],
    description:
      "Knife pleats fall from a fitted waist into gentle movement. A single dress that carries from desk to dinner.",
    details: [
      "Recycled crepe de chine",
      "Fitted bodice, pleated skirt",
      "Concealed side zip",
      "Machine wash delicate",
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function relatedProducts(slug: string, limit = 4): Product[] {
  const current = getProduct(slug);
  if (!current) return PRODUCTS.slice(0, limit);
  return PRODUCTS.filter(
    (p) => p.slug !== slug && p.category === current.category,
  )
    .concat(PRODUCTS.filter((p) => p.slug !== slug && p.category !== current.category))
    .slice(0, limit);
}

export interface Collection {
  title: string;
  blurb: string;
  href: string;
  image: string;
}

export const COLLECTIONS: Collection[] = [
  {
    title: "The Outerwear Edit",
    blurb: "Coats built to outlast the season.",
    href: "/shop?category=Outerwear",
    image: unsplash("1434389677669-e08b4cac3105", 1000),
  },
  {
    title: "Knitwear",
    blurb: "Merino and cashmere, endlessly layered.",
    href: "/shop?category=Knitwear",
    image: unsplash("1515886657613-9f3515b0c78f", 1000),
  },
  {
    title: "Evening",
    blurb: "Bias silk and quiet drama.",
    href: "/shop?category=Dresses",
    image: unsplash("1485462537746-965f33f7f6a7", 1000),
  },
];

export const LOOKBOOK: string[] = [
  unsplash("1441986300917-64674bd600d8", 900),
  unsplash("1529139574466-a303027c1d8b", 900),
  unsplash("1507680434567-5739c80be1ac", 900),
  unsplash("1552374196-c4e7ffc6e126", 900),
];

export const HERO_IMAGE = unsplash("1490481651871-ab68de25d43d", 1920);
