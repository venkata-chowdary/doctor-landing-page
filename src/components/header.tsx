"use client";

import { useEffect, useRef, useState } from "react";

import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import Link from "next/link";

import BookArrow from "@/components/book-arrow";
import { clinic } from "@/data/clinic";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/94 backdrop-blur-sm">
      <div className="page-container flex h-18 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={clinic.labels.homeLink}
          className="flex min-h-tap flex-col justify-center"
          onClick={() => setMenuOpen(false)}
        >
          <span className="text-h4 font-medium tracking-title text-foreground">{clinic.name}</span>
          <span className="text-caption text-muted-foreground">{clinic.shortTitle}</span>
        </Link>

        <nav aria-label={clinic.labels.primaryNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {clinic.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-tap items-center rounded-full px-3 text-body-sm font-medium text-foreground transition-colors duration-200 ease-standard hover:bg-accent hover:text-accent-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={clinic.bookingHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group/button hidden min-h-tap items-center gap-2 rounded-full bg-primary px-5 text-button font-medium text-primary-foreground transition-[background-color,transform] duration-200 ease-standard hover:bg-primary-hover motion-safe:active:scale-[0.98] md:inline-flex"
          >
            {clinic.labels.book}
            <BookArrow />
            <span className="sr-only">({clinic.labels.opensInNewTab})</span>
          </a>
          <a
            href={clinic.phone.callHref}
            aria-label={clinic.labels.callDoctor}
            className="inline-flex size-tap items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors duration-200 ease-standard hover:bg-primary-hover md:hidden"
          >
            <Phone aria-hidden="true" className="size-5" />
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? clinic.labels.closeMenu : clinic.labels.openMenu}
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex size-tap items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 ease-standard hover:bg-accent lg:hidden"
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="animate-menu-in motion-reduce:animate-none absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-border bg-white lg:hidden">
          <nav aria-label={clinic.labels.primaryNav} className="page-container py-4">
            <ul className="flex flex-col">
              {clinic.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-tap items-center rounded-md px-3 text-body font-medium text-foreground transition-colors duration-200 ease-standard hover:bg-accent hover:text-accent-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={clinic.bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="group/button mt-3 inline-flex min-h-tap w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-button font-medium text-primary-foreground transition-[background-color,transform] duration-200 ease-standard hover:bg-primary-hover motion-safe:active:scale-[0.98]"
            >
              <CalendarCheck aria-hidden="true" className="size-5" />
              {clinic.labels.book}
              <BookArrow />
              <span className="sr-only">({clinic.labels.opensInNewTab})</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
