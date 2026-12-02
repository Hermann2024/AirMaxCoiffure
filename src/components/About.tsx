import { SALON } from "@/lib/salon";

export function About() {
  return (
    <section
      id="salon"
      className="relative overflow-hidden bg-[var(--navy)] py-20 text-white md:py-28"
    >
      <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[var(--blue)]/20 blur-3xl" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--blue-bright)]">
            Le salon
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-[0.06em] md:text-5xl">
            Chez Pythagore
          </h2>
          <p className="mt-6 text-white/75 leading-relaxed">
            AirMax, c&apos;est un salon de proximité à {SALON.area}. Coupes
            afro, dégradés, barbes et finitions soignées — sans fioritures,
            avec le souci du détail.
          </p>
          <p className="mt-4 text-white/75 leading-relaxed">
            Réservez votre créneau en ligne : votre rendez-vous apparaît
            directement sur la tablette du salon.
          </p>
        </div>

        <dl className="grid gap-6 border-l border-white/15 pl-8">
          <div>
            <dt className="text-xs uppercase tracking-[0.25em] text-white/45">
              Adresse
            </dt>
            <dd className="salon-address mt-2 text-lg leading-relaxed no-underline">
              {SALON.address}
              <br />
              {SALON.city}
              <br />
              <span className="text-white/70">{SALON.area}</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.25em] text-white/45">
              Horaires
            </dt>
            <dd className="mt-2 text-lg">{SALON.hours.label}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.25em] text-white/45">
              Téléphone
            </dt>
            <dd className="mt-2 text-lg">
              <a
                href={`tel:${SALON.phoneTel}`}
                className="transition hover:text-[var(--blue-bright)]"
              >
                {SALON.phone}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
