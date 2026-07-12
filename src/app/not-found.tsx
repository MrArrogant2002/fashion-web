import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-7xl place-items-center px-4 py-20 text-center sm:px-6">
      <div>
        <p className="eyebrow text-clay">Error 404</p>
        <h1 className="mt-4 font-serif text-5xl sm:text-6xl">This page has wandered off.</h1>
        <p className="mt-4 text-ink-soft">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          href="/"
          className={buttonVariants({ variant: "primary", size: "lg", className: "mt-8" })}
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
