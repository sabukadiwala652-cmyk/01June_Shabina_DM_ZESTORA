import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Lightweight section container without client-side hydration or opacity-0 paint delays.
 */
export function AnimatedSection({
  children,
  className,
}: AnimatedSectionProps) {
  return <div className={cn(className)}>{children}</div>;
}
