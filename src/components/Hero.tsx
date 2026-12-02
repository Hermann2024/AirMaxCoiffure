import Image from "next/image";
import Link from "next/link";
import { SALON } from "@/lib/salon";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <Image
        src="/hero-salon.jpg"
        alt="Intérieur du salon AirMax"
        fill
        priority
        className="object-cover object-center animate-slow-zoom"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--navy)]/75 via-[var(--navy)]/55 to-[var(--navy)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(43,108,176,0.35),transparent_55%)]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:pb-24">
        <p className="animate-fade-up mb-4 text-xs uppercase tracking-[0.35em] text-white/70">
          {SALON.area} · Lille
        </p>
        <h1 className="animate-fade-up font-[family-name:var(--font-display)] text-[clamp(3.4rem,12vw,7.5rem)] leading-[0.9] tracking-[0.08em] text-white delay-100">
          AIRMAX
        </h1>
        <p className="animate-fade-up mt-5 max-w-md text-base text-white/80 delay-200 md:text-lg">
          Coupes nettes, dégradés précis. Réservez en ligne, Pythagore vous
          accueille à Porte des Postes.
        </p>
        <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-4 delay-300">
          <Link
            href="/reserver"
            className="bg-white px-7 py-3.5 text-sm font-semibold tracking-wide text-[var(--navy)] transition hover:bg-[var(--blue)] hover:text-white"
          >
            Prendre rendez-vous
          </Link>
          <a
            href={`tel:${SALON.phoneTel}`}
            className="border border-white/40 px-7 py-3.5 text-sm tracking-wide text-white transition hover:border-white hover:bg-white/10"
          >
            Appeler
          </a>
        </div>
      </div>
    </section>
  );
}
