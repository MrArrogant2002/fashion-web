import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "./shop-client";

export const metadata: Metadata = {
  title: "Shop the collection",
  description:
    "Browse VERAINE outerwear, knitwear, dresses, tops and accessories — considered pieces in natural fibres.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ShopClient />
    </Suspense>
  );
}
