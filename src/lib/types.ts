export interface ProductColor {
  name: string;
  /** CSS color value used for the swatch. */
  hex: string;
}

export interface Product {
  slug: string;
  name: string;
  price: number;
  /** Optional strike-through original price for sale items. */
  compareAt?: number;
  category: ProductCategory;
  colors: ProductColor[];
  sizes: string[];
  /** At least two images: first is the primary, second is the hover/gallery shot. */
  images: string[];
  description: string;
  details: string[];
  isNew?: boolean;
  /** Short marketing tag rendered on the card, e.g. "Best seller". */
  badge?: string;
}

export type ProductCategory =
  | "Outerwear"
  | "Knitwear"
  | "Dresses"
  | "Tops"
  | "Trousers"
  | "Accessories";

export interface CartLine {
  /** Composite id of slug + size + color so variants are distinct lines. */
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}
