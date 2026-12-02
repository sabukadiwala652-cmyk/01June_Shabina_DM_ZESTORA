"use client";

import { Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative bg-espresso text-cream">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-10 py-2.5 text-center font-sans text-xs font-medium tracking-wide sm:text-[13px]">
        <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-orange sm:inline" />
        <p>
          Free shipping across India on orders above{" "}
          <span className="font-semibold text-orange">₹499</span> ·{" "}
          <Link
            href="/shop"
            className="underline decoration-orange/60 underline-offset-4 transition-colors hover:text-orange"
          >
            Explore the Fruit Edit
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-cream/70 transition-colors hover:bg-cream/10 hover:text-cream cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
