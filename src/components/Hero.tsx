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
        <p className="animate-fade-up mb-5 text-[0.7rem] uppercase tracking-[0.42em] text-white/65">
          AirMax Coiffure
        </p>
        <p className="animate-fade-up font-[family-name:var(--font-elegant)] text-[clamp(1.45rem,3.4vw,2rem)] font-medium italic tracking-[0.02em] text-white/90 delay-100">
          Bienvenue chez
        </p>
        <h1 className="animate-fade-up mt-1 font-[family-name:var(--font-display)] text-[clamp(3.2rem,11vw,6.8rem)] leading-[0.92] tracking-[0.06em] text-white delay-150">
          Pythagore
        </h1>
        <div
          className="animate-fade-up mt-5 h-px w-16 bg-gradient-to-r from-white/70 to-transparent delay-200"
          aria-hidden="true"
        />
        <p className="animate-fade-up mt-5 max-w-lg text-base font-light leading-relaxed text-white/78 delay-250 md:text-lg">
          Coupes nettes, dégradés précis.
          <span className="salon-address mt-2 block text-sm tracking-wide text-white/70 no-underline md:text-base">
            {SALON.fullAddress}
          </span>
        </p>
        <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-4 delay-300">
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
