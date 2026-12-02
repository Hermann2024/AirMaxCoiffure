"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { SALON } from "@/lib/salon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--navy)]/95 py-3 shadow-lg shadow-black/20 backdrop-blur-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="AirMax accueil">
          <Logo invert size={40} />
        </Link>

        <nav className="hidden items-center gap-8 text-sm tracking-wide text-white/80 md:flex">
          <a href="#services" className="transition hover:text-white">
            Prestations
          </a>
          <a href="#salon" className="transition hover:text-white">
            Le salon
          </a>
          <a href="#avis" className="transition hover:text-white">
            Avis
          </a>
          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${SALON.phoneTel}`}
            className="hidden text-sm text-white/70 transition hover:text-white sm:inline"
          >
            {SALON.phone}
          </a>
          <Link
            href="/reserver"
            className="bg-[var(--blue)] px-4 py-2.5 text-sm font-medium tracking-wide text-white transition hover:bg-[var(--blue-bright)]"
          >
            Réserver
          </Link>
        </div>
      </div>
    </header>
  );
}
