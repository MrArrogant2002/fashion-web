import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { ToastProvider } from "@/lib/toast";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://veraine.vercel.app"),
  title: {
    default: "VERAINE — Considered clothing for a slower wardrobe",
    template: "%s · VERAINE",
  },
  description:
    "VERAINE is a modern fashion house making considered, long-lasting pieces in natural fibres. Outerwear, knitwear, dresses and more.",
  keywords: [
    "fashion",
    "ecommerce",
    "clothing",
    "outerwear",
    "knitwear",
    "sustainable fashion",
  ],
  openGraph: {
    title: "VERAINE — Considered clothing for a slower wardrobe",
    description:
      "A modern fashion house making considered, long-lasting pieces in natural fibres.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${fraunces.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <ToastProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
