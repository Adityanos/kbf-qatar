"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  {
    href: "/about",
    label: "About",
    children: [
      { href: "/about", label: "Our Story" },
      { href: "/about#mission", label: "Mission & Vision" },
      { href: "/about#managing-committee", label: "Committee" },
    ],
  },
  {
    href: "/programs",
    label: "Programs",
    children: [
      { href: "/programs#training", label: "Training Sessions" },
      { href: "/programs#business-meet", label: "Business Meet" },
      { href: "/programs#conclave", label: "Conclave" },
      { href: "/programs#education", label: "Education Series" },
    ],
  },
  { href: "/membership", label: "Membership" },
  { href: "/media", label: "Media" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-stone shadow-sm"
          : "bg-ivory border-b border-stone"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group flex-shrink-0" aria-label="KBF Qatar home">
            <div className="w-9 h-9 rounded-lg bg-ink flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
              <span className="text-white text-xs font-bold tracking-tight leading-none group-hover:text-ink transition-colors duration-300">KBF</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-ink text-sm font-semibold leading-tight tracking-tight">Kerala Business Forum</p>
              <p className="text-text-muted text-[10px] font-medium tracking-[0.15em] uppercase leading-none mt-0.5">Qatar</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5" role="navigation" aria-label="Main">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    isActive(link.href)
                      ? "text-ink bg-sand"
                      : "text-text-secondary hover:text-ink hover:bg-sand/60"
                  )}
                  aria-current={isActive(link.href) ? "page" : undefined}
                >
                  {link.label}
                  {link.children && (
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200",
                        openDropdown === link.label && "rotate-180"
                      )}
                    />
                  )}
                </Link>

                {/* Dropdown */}
                {link.children && openDropdown === link.label && (
                  <div
                    className="absolute top-full left-0 mt-1.5 w-52 bg-ivory border border-stone rounded-xl shadow-lg py-1.5 z-50"
                    style={{ animation: "fade-in 0.15s ease-out" }}
                  >
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex items-center px-4 py-2.5 text-sm text-text-secondary hover:text-ink hover:bg-sand/60 transition-colors duration-150"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button asChild variant="dark" size="default">
              <Link href="/membership">Be A Member</Link>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-lg hover:bg-sand transition-colors duration-200"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5 text-ink" /> : <Menu className="w-5 h-5 text-ink" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-[calc(4rem+1px)] bg-ivory z-50 overflow-y-auto">
          <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center h-12 px-4 rounded-xl text-sm font-medium transition-colors duration-200",
                    isActive(link.href)
                      ? "text-ink bg-sand font-semibold"
                      : "text-text-secondary hover:text-ink hover:bg-sand/60"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="ml-4 mt-0.5 flex flex-col gap-0.5 mb-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="flex items-center h-10 px-4 rounded-lg text-sm text-text-muted hover:text-ink hover:bg-sand/60 transition-colors duration-150"
                        onClick={() => setIsOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-6 pt-6 border-t border-stone">
              <Button asChild className="w-full" size="lg" variant="dark">
                <Link href="/membership" onClick={() => setIsOpen(false)}>
                  Be A Member
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
