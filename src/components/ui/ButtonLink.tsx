import Link from "next/link";
import { cn } from "./primitives";

type ButtonVariant = "primary" | "secondary" | "outline-dark" | "outline-light" | "green";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-axon-blue text-white hover:bg-axon-blue-dark border border-transparent shadow-sm",
  secondary:
    "bg-navy-900 text-white hover:bg-navy-800 border border-transparent shadow-sm",
  green:
    "bg-axon-green-dark text-white hover:bg-axon-green border border-transparent shadow-sm",
  "outline-dark":
    "bg-transparent text-navy-900 border border-line-strong hover:border-navy-900 hover:bg-surface",
  "outline-light":
    "bg-transparent text-white border border-white/35 hover:border-white hover:bg-white/10",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-5.5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[15px]",
};

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[4px] font-display font-semibold tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </Link>
  );
}
