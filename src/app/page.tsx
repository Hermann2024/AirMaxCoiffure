import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Reviews } from "@/components/Reviews";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Reviews />
        <section className="bg-[var(--blue-soft)] py-16 md:py-20">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-4xl tracking-[0.06em] text-[var(--navy)]">
                Prêt pour une coupe nette ?
              </h2>
              <p className="mt-2 text-[var(--ink-muted)]">
                Choisissez votre créneau — le salon le reçoit aussitôt.
              </p>
            </div>
            <Link
              href="/reserver"
              className="bg-[var(--navy)] px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition hover:bg-[var(--blue)]"
            >
              Réserver maintenant
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
