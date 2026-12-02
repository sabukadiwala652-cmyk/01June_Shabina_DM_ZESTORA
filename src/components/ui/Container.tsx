import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerSize = "narrow" | "default" | "wide" | "full";

interface ContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  className?: string;
  as?: "div" | "section" | "main" | "header" | "footer" | "article";
}

const sizeClasses: Record<ContainerSize, string> = {
  narrow: "max-w-4xl",
  default: "max-w-7xl",
  wide: "max-w-[1440px]",
  full: "max-w-full",
};

/**
 * Responsive container utility enforcing consistent horizontal gutters and max-widths.
 */
export function Container({
  children,
  size = "default",
  className,
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-10",
        sizeClasses[size],
        className
      )}
    >
      {children}
    </Component>
  );
}
