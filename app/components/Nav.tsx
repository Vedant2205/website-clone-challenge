"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md bg-white/70 dark:bg-black/30 border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-[var(--container-3xl)] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="#" className="font-semibold tracking-tight">
            Kaleo
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {[
              ["Work", "#work"],
              ["Services", "#services"],
              ["About", "#about"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                {label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="inline-flex items-center rounded-full bg-foreground text-background px-4 py-2 text-sm font-medium hover:opacity-90 transition"
            >
              Get in touch
            </Link>
          </div>
          <button
            aria-label="Toggle menu"
            className="md:hidden inline-flex items-center justify-center size-10 rounded-full border border-border"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-[max-height,opacity] duration-300 overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-[var(--container-3xl)] px-4 sm:px-6 lg:px-8 py-4 space-y-2">
          {[
            ["Work", "#work"],
            ["Services", "#services"],
            ["About", "#about"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-md text-base text-foreground/80 hover:bg-secondary"
            >
              {label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex items-center rounded-full bg-foreground text-background px-4 py-2 text-sm font-medium"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </header>
  );
}
