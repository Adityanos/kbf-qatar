"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/membership", label: "Membership" },
  { href: "/media", label: "Media" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full bg-ink" style={{ borderBottom: "1px solid #1a1a1a" }}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-[72px]">

          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group" aria-label="KBF Qatar home">
            <span className="font-display text-accent text-[20px] font-normal tracking-[3px] group-hover:opacity-80 transition-opacity duration-200">
              KBF
            </span>
            <span className="text-white/25 text-[8px] tracking-[2px] uppercase font-light mt-[3px]">
              Kerala Business Forum Qatar
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-9" role="navigation" aria-label="Main">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "text-[13px] tracking-[1px] transition-colors duration-200",
                  isActive(href)
                    ? "text-accent"
                    : "text-white/50 hover:text-white"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Link
              href="/membership"
              className="text-[11px] tracking-[2px] uppercase text-white/50 hover:text-accent border hover:border-accent px-5 py-2.5 transition-all duration-200"
              style={{ borderColor: "rgba(255,255,255,0.15)" }}
            >
              Be A Member
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex items-center justify-center w-11 h-11 text-white/50 hover:text-white transition-colors duration-200"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-ink z-50 overflow-y-auto">
          <nav className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col" aria-label="Mobile navigation">
            {[{ href: "/", label: "Home" }, ...navLinks].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "py-5 text-[15px] tracking-[1px] transition-colors duration-200",
                  isActive(href) && href !== "/" ? "text-accent" : "text-white/50 hover:text-white"
                )}
                style={{ borderBottom: "1px solid #1a1a1a" }}
                onClick={() => setIsOpen(false)}
              >
                {label}
              </Link>
            ))}
            <div className="mt-10">
              <Link
                href="/membership"
                className="block w-full text-center border border-accent text-accent text-[11px] tracking-[2px] uppercase py-4 hover:bg-accent hover:text-ink transition-all duration-200"
                onClick={() => setIsOpen(false)}
              >
                Be A Member
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
