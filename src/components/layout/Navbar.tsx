"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { clsx } from "clsx";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function BrandMark({ size = 28 }: { size?: number }) {
  const iconSize = Math.round(size * 0.64);
  return (
    <span
      className="inline-flex items-center justify-center rounded-md bg-accent text-primary shrink-0 elev-sm"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width={iconSize}
        height={iconSize}
      >
        <path
          d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12 2.5V12M12 12L20 7M12 12L4 7M12 12V21.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="1.8" fill="currentColor" />
      </svg>
    </span>
  );
}

const NAV_LINKS = [
  { name: "Products", href: "/#creations" },
  { name: "Work", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Writing", href: "/blog" },
  { name: "Attic", href: "/attic" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const isLinkActive = (href: string) => {
    if (href === "/#creations") {
      return (
        pathname?.startsWith("/projects/symbiote") ||
        pathname?.startsWith("/projects/chesster") ||
        pathname?.startsWith("/projects/kubespark")
      );
    }
    if (href === "/projects") {
      return pathname === "/projects";
    }
    return pathname === href || pathname?.startsWith(href + "/");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-background/90 backdrop-blur-md rule-b">
      <nav
        className="max-w-[1280px] mx-auto h-full px-5 md:px-10 flex items-center justify-between gap-6"
        aria-label="Main navigation"
      >
        {/* Canonical Brand Mark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-foreground hover:opacity-90 transition-opacity"
          aria-label="anuragambuj.com - Home"
        >
          <BrandMark size={28} />
          <span className="font-mono text-[13px] font-medium tracking-tight whitespace-nowrap">
            anuragambuj.com
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "text-[13px] transition-colors",
                  active
                    ? "text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle className="w-[34px] h-[34px] rounded-lg bg-card text-muted-foreground hover:text-foreground flex items-center justify-center elev-sm transition-colors" />
          <Link
            href="/contact"
            className={clsx(
              "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-medium transition-opacity hover:opacity-90 elev-sm",
              pathname === "/contact"
                ? "bg-primary text-primary-foreground"
                : "bg-foreground text-background"
            )}
          >
            <span>Contact</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle className="w-8 h-8 rounded-lg bg-card text-muted-foreground hover:text-foreground flex items-center justify-center elev-sm transition-colors" />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-card text-foreground font-mono text-[11px] font-medium elev-sm"
          >
            {isOpen ? <X size={15} /> : <Menu size={15} />}
            <span>{isOpen ? "CLOSE" : "MENU"}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-background rule-b px-5 py-4 elev-md">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={clsx(
                    "px-3 py-2.5 rounded-lg text-sm transition-colors",
                    active
                      ? "bg-card text-primary font-semibold elev-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium elev-sm"
            >
              <span>Contact</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
