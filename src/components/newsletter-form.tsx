"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { useToast } from "@/lib/toast";

export function NewsletterForm() {
  const { notify } = useToast();
  const [email, setEmail] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    // Front-end demo only — no data leaves the browser.
    notify("Thanks — you're on the list.");
    setEmail("");
  }

  return (
    <form onSubmit={onSubmit} className="flex max-w-sm items-center border-b border-ink/30 py-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        aria-label="Email address"
        className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-soft/70 focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="text-ink-soft transition-colors hover:text-clay"
      >
        <ArrowRight className="size-5" />
      </button>
    </form>
  );
}
