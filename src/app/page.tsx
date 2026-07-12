import Image from "next/image";
import Link from "next/link";
import { Leaf, RotateCcw, Sparkles } from "lucide-react";
import { COLLECTIONS, HERO_IMAGE, LOOKBOOK, PRODUCTS, unsplash } from "@/lib/products";
import { Reveal } from "@/components/reveal";
import { Marquee } from "@/components/marquee";
import { ProductCard } from "@/components/product-card";
import { PitchCTA } from "@/components/pitch-cta";
import { buttonVariants } from "@/components/ui/button";

const PROMISES = [
  {
    icon: Leaf,
    title: "Natural materials",
    body: "Merino, cashmere, silk and organic cotton — chosen to age gracefully, not end up in landfill.",
  },
  {
    icon: Sparkles,
    title: "Made responsibly",
    body: "Small runs in family-owned ateliers across Portugal, Italy and Spain. No overproduction.",
  },
  {
    icon: RotateCcw,
    title: "30-day returns",
    body: "Take your time. If it isn't right, send it back within 30 days — shipping is on us.",
  },
];

export default function HomePage() {
  const edit = PRODUCTS.slice(0, 8);

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[88vh] min-h-[560px] items-end overflow-hidden">
        <Image
          src={HERO_IMAGE}
          alt="VERAINE autumn collection"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20">
          <Reveal>
            <p className="eyebrow text-paper/80">Autumn / Winter 2025</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] text-paper sm:text-6xl lg:text-7xl">
              Considered clothing for a slower wardrobe.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-lg text-base text-paper/80">
              Timeless pieces in natural fibres, made in small batches to be worn
              for years — not seasons.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className={buttonVariants({
                  variant: "primary",
                  size: "lg",
                  className: "bg-paper text-ink hover:bg-clay hover:text-paper",
                })}
              >
                Shop the collection
              </Link>
              <Link
                href="/shop?category=Knitwear"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "border-paper/50 text-paper hover:bg-paper hover:text-ink",
                })}
              >
                Explore knitwear
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee />

      {/* Collections */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <Reveal>
            <div>
              <p className="eyebrow text-clay">Shop by category</p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">The collections</h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/shop"
              className="text-sm text-ink-soft underline-offset-4 hover:text-ink hover:underline"
            >
              View everything →
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {COLLECTIONS.map((collection, i) => (
            <Reveal as="article" key={collection.title} delay={i * 0.08}>
              <Link href={collection.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-paper-dark">
                  <Image
                    src={collection.image}
                    alt={collection.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-paper">
                    <h3 className="font-serif text-2xl">{collection.title}</h3>
                    <p className="mt-1 text-sm text-paper/80">{collection.blurb}</p>
                    <span className="eyebrow mt-4 inline-block text-paper">Shop now →</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* The edit */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:pb-28">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <Reveal>
            <div>
              <p className="eyebrow text-clay">Just landed</p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">The edit</h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/shop" className={buttonVariants({ variant: "outline", size: "md" })}>
              Shop all
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {edit.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      {/* Promise */}
      <section className="border-y border-line bg-paper-dark">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-3">
          {PROMISES.map((promise, i) => (
            <Reveal key={promise.title} delay={i * 0.08}>
              <div className="flex flex-col items-start">
                <promise.icon className="size-7 text-clay" strokeWidth={1.5} />
                <h3 className="mt-4 font-serif text-xl">{promise.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{promise.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Lookbook */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <p className="eyebrow text-clay">The lookbook</p>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
            Dressing, quietly. A study in texture, tone and restraint.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          <Reveal className="md:col-span-2 md:row-span-2">
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-dark md:aspect-auto md:h-full">
              <Image
                src={LOOKBOOK[0]}
                alt="Lookbook editorial"
                fill
                sizes="(max-width: 768px) 50vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          {LOOKBOOK.slice(1).map((src, i) => (
            <Reveal key={src} delay={i * 0.06}>
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-dark">
                <Image
                  src={src}
                  alt="Lookbook editorial"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Story */}
      <section id="story" className="scroll-mt-24 bg-ink text-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={unsplash("1490114538077-0a7f8cb49891", 1200)}
                alt="Inside the VERAINE atelier"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <p className="eyebrow text-clay">Our story</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
                A house built on fewer, better things.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-paper/75">
                VERAINE began with a simple frustration: wardrobes full of clothes
                that fell apart in a season. We make the opposite — considered
                pieces, cut from natural fibres, produced in small runs by makers
                we know by name.
              </p>
              <p className="mt-4 text-base leading-relaxed text-paper/75">
                Every garment is designed to be repaired, re-worn and handed down.
                Buy less. Choose well. Keep it for years.
              </p>
              <Link
                href="/shop"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "mt-8 border-paper/40 text-paper hover:bg-paper hover:text-ink",
                })}
              >
                Discover the collection
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <PitchCTA />
    </>
  );
}
