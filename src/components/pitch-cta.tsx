import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "./ui/button";

/**
 * Portfolio pitch banner. This store is a concept piece; the banner converts
 * a visiting client/recruiter into a conversation.
 */
export function PitchCTA() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-clay">A concept by Rapolu Eswara Balu</p>
            <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-[1.1] sm:text-5xl">
              Like this storefront? I design and build the real thing.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/70">
              VERAINE is a fictional brand I designed and shipped end-to-end —
              from the visual language to the responsive build. If you want a
              store, landing page, or web app that looks and performs like this,
              let&apos;s talk.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
            <a
              href="mailto:balu123456sbb@gmail.com?subject=Website%20project"
              className={buttonVariants({
                variant: "primary",
                size: "lg",
                className: "bg-paper text-ink hover:bg-clay hover:text-paper",
              })}
            >
              Start a project
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href="/shop"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "border-paper/40 text-paper hover:bg-paper hover:text-ink",
              })}
            >
              Explore the store
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
