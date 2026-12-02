import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "orange" | "green" | "red" | "espresso" | "cream";

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  orange: "bg-orange/20 text-espresso border-orange/40",
  green: "bg-green/15 text-espresso border-green/35",
  red: "bg-red/15 text-red border-red/30",
  espresso: "bg-espresso text-cream border-espresso",
  cream: "bg-cream-deep text-espresso border-border-subtle",
};

/**
 * Compact pill badge for categories, product highlights, and editorial tags.
 */
export function Badge({
  children,
  tone = "cream",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-sans text-xs font-medium tracking-wide",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
