import { Suspense } from "react";
import Link from "next/link";
import { BookingForm } from "@/components/BookingForm";
import { Logo } from "@/components/Logo";

export const metadata = {
  title: "Réserver · AirMax Coiffure",
  description: "Prenez rendez-vous en ligne chez AirMax Coiffure, Porte des Postes.",
};

export default function ReserverPage() {
  return (
    <div className="min-h-[100svh] bg-[var(--background)]">
      <header className="border-b border-[var(--line)] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/">
            <Logo size={40} />
          </Link>
          <Link
            href="/"
            className="text-sm text-[var(--ink-muted)] transition hover:text-[var(--navy)]"
          >
            Retour
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[var(--blue)]">
          Réservation en ligne
        </p>
        <h1 className="mb-10 font-[family-name:var(--font-display)] text-4xl tracking-[0.06em] text-[var(--navy)] md:text-5xl">
          Prendre rendez-vous
        </h1>
        <Suspense
          fallback={
            <p className="text-sm text-[var(--ink-muted)]">Chargement…</p>
          }
        >
          <BookingForm />
        </Suspense>
      </main>
    </div>
  );
}
