"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { MAIN_NAV } from "@/data/site-config";
import { AxonLogo } from "./AxonLogo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cn } from "@/components/ui/primitives";

export function Header() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 w-full bg-white transition-shadow duration-200",
        scrolled ? "border-b border-line shadow-[0_6px_24px_-12px_rgba(11,26,46,0.12)]" : "border-b border-line/80"
      )}
    >
      {/* Subtle 3px official Axon brand stripe */}
      <div className="axon-accent-bar h-[3px] w-full" aria-hidden="true" />

      <div className="mx-auto flex h-[82px] max-w-[1320px] items-center justify-between gap-3 px-4 sm:h-[90px] sm:px-6 lg:h-[96px] lg:gap-5 xl:px-8">
        <AxonLogo tone="light" size="header" priority />

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 xl:flex xl:gap-1">
          {MAIN_NAV.map((item) => {
            const active = isActive(item.href);
            if (item.children && item.children.length > 0) {
              const isOpen = openDropdown === item.label;
              const isServices = item.label === "Services";
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={cn(
                      "inline-flex items-center gap-1 whitespace-nowrap rounded-[4px] px-2 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-[13.5px]",
                      active
                        ? "text-axon-blue"
                        : "text-navy-900/85 hover:text-axon-blue"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-150",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen ? (
                    <div
                      className={cn(
                        "absolute top-full pt-2",
                        isServices ? "left-1/2 w-[620px] -translate-x-1/2" : "left-0 w-[340px]"
                      )}
                    >
                      <div className="rounded-[8px] border border-line bg-white p-4 shadow-[0_24px_48px_-16px_rgba(11,26,46,0.18)]">
                        <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                            {item.label}
                          </span>
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-axon-blue hover:text-axon-blue-dark"
                          >
                            View overview
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        </div>
                        <ul
                          className={cn(
                            "grid gap-1",
                            isServices ? "grid-cols-2" : "grid-cols-1"
                          )}
                        >
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className={cn(
                                  "block rounded-[6px] px-3 py-2.5 transition-colors hover:bg-surface",
                                  pathname === child.href && "bg-axon-blue-soft/60"
                                )}
                              >
                                <span className="block text-[13.5px] font-semibold text-navy-900">
                                  {child.label}
                                </span>
                                {child.description ? (
                                  <span className="mt-0.5 block text-[12px] leading-snug text-muted">
                                    {child.description}
                                  </span>
                                ) : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap rounded-[4px] px-2 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-[13.5px]",
                  active
                    ? "text-axon-blue"
                    : "text-navy-900/85 hover:text-axon-blue"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden sm:block">
            <ButtonLink
              href="/contact"
              variant="primary"
              size="sm"
              className="whitespace-nowrap px-4 text-[13px]"
            >
              Discuss Your Requirements
            </ButtonLink>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-line text-navy-900 transition-colors hover:bg-surface xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-88px)] overflow-y-auto border-t border-line bg-white px-5 pb-6 pt-3 xl:hidden"
        >
          <ul className="divide-y divide-line">
            {MAIN_NAV.map((item) => {
              if (item.children && item.children.length > 0) {
                const expanded = mobileExpanded === item.label;
                return (
                  <li key={item.label} className="py-1">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() =>
                        setMobileExpanded(expanded ? null : item.label)
                      }
                      className="flex w-full items-center justify-between py-3 text-left font-display text-[15px] font-semibold text-navy-900"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-muted transition-transform",
                          expanded && "rotate-180"
                        )}
                      />
                    </button>
                    {expanded ? (
                      <ul className="mb-3 space-y-1 border-l-2 border-axon-green pl-4">
                        <li>
                          <Link
                            href={item.href}
                            className="block py-1.5 text-sm font-semibold text-axon-blue"
                          >
                            {item.label} Overview
                          </Link>
                        </li>
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block py-1.5 text-sm text-body hover:text-navy-900"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block py-3.5 font-display text-[15px] font-semibold",
                      isActive(item.href) ? "text-axon-blue" : "text-navy-900"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-5">
            <ButtonLink href="/contact" variant="primary" size="md" className="w-full">
              Discuss Your Requirements
            </ButtonLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
