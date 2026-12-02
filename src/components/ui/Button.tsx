import Link from "next/link";
import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "outline"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-espresso text-cream hover:bg-espresso-soft shadow-button hover:-translate-y-0.5",
  secondary:
    "bg-orange text-espresso font-semibold hover:bg-orange-hover shadow-button hover:-translate-y-0.5",
  accent:
    "bg-red text-cream font-semibold hover:bg-red-hover shadow-button hover:-translate-y-0.5",
  outline:
    "border border-espresso/25 bg-transparent text-espresso hover:border-espresso hover:bg-espresso/5",
  ghost:
    "bg-transparent text-espresso hover:bg-cream-deep/70",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs sm:text-sm",
  md: "h-11 px-6 text-sm sm:text-base",
  lg: "h-13 px-8 text-base",
};

export function getButtonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
) {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

/**
 * Reusable ZESTORA button component with DM Sans medium/semibold typography.
 */
export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

/**
 * Next.js Link styled identically to ZESTORA Button variants.
 */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: ButtonLinkProps) {
  return (
    <Link href={href} className={getButtonClasses(variant, size, className)}>
      {children}
    </Link>
  );
}
