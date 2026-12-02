import Link from "next/link";
import { SERVICES } from "@/lib/salon";

export function Services() {
  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--blue)]">
          Prestations
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-[0.06em] text-[var(--navy)] md:text-5xl">
          Ce que l&apos;on fait bien
        </h2>
        <p className="mt-4 max-w-xl text-[var(--ink-muted)]">
          Des prestations hommes et enfants, soignées et efficaces — du dégradé
          net à la coupe complète.
        </p>

        <ul className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {SERVICES.map((service) => (
            <li
              key={service.id}
              className="group flex flex-col gap-2 py-6 transition sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="text-lg font-medium text-[var(--navy)] transition group-hover:text-[var(--blue)]">
                  {service.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                  {service.description} · {service.duration} min
                </p>
              </div>
              <div className="flex items-center gap-6">
                <span className="font-[family-name:var(--font-display)] text-2xl tracking-wider text-[var(--navy)]">
                  {service.price}&nbsp;€
                </span>
                <Link
                  href={`/reserver?service=${service.id}`}
                  className="text-sm font-medium text-[var(--blue)] underline-offset-4 transition hover:underline"
                >
                  Réserver
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
