import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site-config";
import { cn } from "@/components/ui/primitives";

interface LogoProps {
  tone?: "light" | "dark";
  size?: "header" | "footer";
  className?: string;
  priority?: boolean;
}

/**
 * Renders the exact official Axon Outsourcing logo (public/brand/axon-logo.png)
 * preserving its original 300×95 aspect ratio and brand colours.
 * On dark backgrounds it sits inside a crisp white plate until an approved
 * reversed SVG logo is supplied.
 */
export function AxonLogo({
  tone = "light",
  size = "header",
  className,
  priority = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${SITE_CONFIG.name} — Home`}
      className={cn(
        "inline-flex shrink-0 items-center transition-opacity hover:opacity-90",
        tone === "dark" && "rounded-[5px] bg-white px-4 py-2.5 shadow-sm",
        className
      )}
    >
      <Image
        src={SITE_CONFIG.brand.logoPath}
        alt={SITE_CONFIG.brand.logoAlt}
        width={SITE_CONFIG.brand.logoWidth}
        height={SITE_CONFIG.brand.logoHeight}
        priority={priority}
        className={cn(
          "w-auto object-contain",
          size === "header"
            ? "h-12 sm:h-14 lg:h-[58px] xl:h-[66px]"
            : "h-11 sm:h-12"
        )}
      />
    </Link>
  );
}
