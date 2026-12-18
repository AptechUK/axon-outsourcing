import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site-config";
import { cn } from "@/components/ui/primitives";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
}

/**
 * Renders the exact official Axon Outsourcing logo (public/brand/axon-logo.png)
 * preserving original proportions and brand colours. On dark backgrounds it sits
 * inside a crisp white plate until an approved reversed SVG logo is supplied.
 */
export function AxonLogo({ tone = "light", className, priority = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${SITE_CONFIG.name} — Home`}
      className={cn(
        "inline-flex shrink-0 items-center transition-opacity hover:opacity-90",
        tone === "dark" && "rounded-[4px] bg-white px-3 py-1.5 shadow-sm",
        className
      )}
    >
      <Image
        src={SITE_CONFIG.brand.logoPath}
        alt={SITE_CONFIG.brand.logoAlt}
        width={SITE_CONFIG.brand.logoWidth}
        height={SITE_CONFIG.brand.logoHeight}
        priority={priority}
        className="h-9 w-auto object-contain sm:h-10"
      />
    </Link>
  );
}
