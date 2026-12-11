"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Container from "@/components/common/Container";
import Logo from "@/components/common/Logo";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Tools", href: "/tools" },
  { name: "Interview", href: "/interview" },
  { name: "Roadmaps", href: "/roadmaps" },
  { name: "AI", href: "/ai" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileButton = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileOpen) {
          event.preventDefault();
          setMobileOpen(false);
          mobileButton.current?.focus();
        }
      }}
      className="sticky top-0 z-50 border-b border-border/80 bg-chrome/85 backdrop-blur-md"
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Logo />

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:block">
            <ul className="flex items-center gap-2 lg:gap-4">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                      isActive(item.href)
                        ? "bg-violet-500/15 text-brand"
                        : "text-subtle hover:bg-card hover:text-foreground"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {/* Mobile Menu Button */}
            <button
              type="button"
              ref={mobileButton}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-site-navigation"
              className="md:hidden inline-flex items-center justify-center rounded-lg border border-border bg-card/80 min-h-11 min-w-11 p-2 text-subtle hover:border-violet-500 hover:text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {mobileOpen ? <X aria-hidden="true" className="w-5 h-5" /> : <Menu aria-hidden="true" className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <nav
          id="mobile-site-navigation"
          aria-label="Mobile Navigation"
          hidden={!mobileOpen}
          className="md:hidden border-t border-border py-4 space-y-2"
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`flex min-h-11 items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                isActive(item.href)
                  ? "bg-brand-soft/60 text-brand border border-violet-700/50"
                  : "text-subtle hover:bg-card hover:text-foreground"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}