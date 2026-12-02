"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SERVICES, getService } from "@/lib/salon";
import { formatDisplayDate, getBookableDates } from "@/lib/slots";

type Step = "service" | "datetime" | "info" | "done";

export function BookingForm() {
  const searchParams = useSearchParams();
  const preset = searchParams.get("service");

  const [step, setStep] = useState<Step>("service");
  const [serviceId, setServiceId] = useState(preset || "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [slots, setSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmationId, setConfirmationId] = useState("");

  const dates = useMemo(() => getBookableDates(21), []);
  const service = getService(serviceId);

  useEffect(() => {
    if (preset && getService(preset)) {
      setServiceId(preset);
      setStep("datetime");
    }
  }, [preset]);

  useEffect(() => {
    if (!serviceId || !date) {
      setSlots([]);
      return;
    }
    let cancelled = false;
    setLoadingSlots(true);
    setTime("");
    fetch(
      `/api/appointments?slots=1&date=${encodeURIComponent(date)}&serviceId=${encodeURIComponent(serviceId)}`
    )
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setSlots(data.slots || []);
      })
      .catch(() => {
        if (!cancelled) setSlots([]);
      })
      .finally(() => {
        if (!cancelled) setLoadingSlots(false);
      });
    return () => {
      cancelled = true;
    };
  }, [serviceId, date]);

  async function submit() {
    if (!service || !date || !time || !clientName.trim() || !clientPhone.trim()) {
      setError("Merci de remplir tous les champs.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId,
          date,
          time,
          clientName,
          clientPhone,
          note,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur");
      setConfirmationId(data.appointment.id.slice(0, 8).toUpperCase());
      setStep("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Une erreur est survenue.");
    } finally {
      setSubmitting(false);
    }
  }

  const steps: { id: Step; label: string }[] = [
    { id: "service", label: "Prestation" },
    { id: "datetime", label: "Créneau" },
    { id: "info", label: "Coordonnées" },
  ];

  return (
    <div className="mx-auto w-full max-w-2xl">
      {step !== "done" && (
        <ol className="mb-10 flex gap-2">
          {steps.map((s, i) => {
            const active =
              steps.findIndex((x) => x.id === step) >= i || step === s.id;
            return (
              <li key={s.id} className="flex-1">
                <div
                  className={`h-1 rounded-full transition ${
                    active ? "bg-[var(--blue)]" : "bg-[var(--line)]"
                  }`}
                />
                <p
                  className={`mt-2 text-xs tracking-wide ${
                    active ? "text-[var(--navy)]" : "text-[var(--ink-muted)]"
                  }`}
                >
                  {s.label}
                </p>
              </li>
            );
          })}
        </ol>
      )}

      {step === "service" && (
        <div className="space-y-3 animate-fade-up">
          <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-[0.06em] text-[var(--navy)]">
            Choisir une prestation
          </h2>
          {SERVICES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setServiceId(s.id);
                setStep("datetime");
              }}
              className={`flex w-full items-center justify-between border px-5 py-4 text-left transition ${
                serviceId === s.id
                  ? "border-[var(--blue)] bg-[var(--blue-soft)]"
                  : "border-[var(--line)] hover:border-[var(--blue)]"
              }`}
            >
              <span>
                <span className="block font-medium text-[var(--navy)]">
                  {s.name}
                </span>
                <span className="text-sm text-[var(--ink-muted)]">
                  {s.duration} min
                </span>
              </span>
              <span className="font-[family-name:var(--font-display)] text-xl text-[var(--navy)]">
                {s.price}&nbsp;€
              </span>
            </button>
          ))}
        </div>
      )}

      {step === "datetime" && service && (
        <div className="space-y-8 animate-fade-up">
          <div>
            <button
              type="button"
              onClick={() => setStep("service")}
              className="text-sm text-[var(--blue)] hover:underline"
            >
              ← {service.name}
            </button>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-[0.06em] text-[var(--navy)]">
              Date & heure
            </h2>
          </div>

          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[var(--ink-muted)]">
              Jour
            </p>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {dates.map((d) => {
                const label = formatDisplayDate(d);
                const short = label.split(" ");
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDate(d)}
                    className={`min-w-[4.5rem] shrink-0 border px-3 py-3 text-center transition ${
                      date === d
                        ? "border-[var(--navy)] bg-[var(--navy)] text-white"
                        : "border-[var(--line)] text-[var(--navy)] hover:border-[var(--blue)]"
                    }`}
                  >
                    <span className="block text-[10px] uppercase tracking-wider opacity-70">
                      {short[0]?.slice(0, 3)}
                    </span>
                    <span className="block text-lg font-semibold">{short[1]}</span>
                    <span className="block text-[10px] uppercase">
                      {short[2]?.slice(0, 3)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {date && (
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[var(--ink-muted)]">
                Créneau
              </p>
              {loadingSlots ? (
                <p className="text-sm text-[var(--ink-muted)]">Chargement…</p>
              ) : slots.length === 0 ? (
                <p className="text-sm text-[var(--ink-muted)]">
                  Aucun créneau disponible ce jour-là.
                </p>
              ) : (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {slots.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTime(t)}
                      className={`border py-3 text-sm transition ${
                        time === t
                          ? "border-[var(--blue)] bg-[var(--blue)] text-white"
                          : "border-[var(--line)] text-[var(--navy)] hover:border-[var(--blue)]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            disabled={!date || !time}
            onClick={() => setStep("info")}
            className="w-full bg-[var(--navy)] py-3.5 text-sm font-semibold tracking-wide text-white transition enabled:hover:bg-[var(--blue)] disabled:opacity-40"
          >
            Continuer
          </button>
        </div>
      )}

      {step === "info" && service && (
        <div className="space-y-6 animate-fade-up">
          <div>
            <button
              type="button"
              onClick={() => setStep("datetime")}
              className="text-sm text-[var(--blue)] hover:underline"
            >
              ← Modifier le créneau
            </button>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl tracking-[0.06em] text-[var(--navy)]">
              Vos coordonnées
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              {service.name} · {formatDisplayDate(date)} à {time} ·{" "}
              {service.price}&nbsp;€
            </p>
          </div>

          <label className="block">
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Nom
            </span>
            <input
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="mt-2 w-full border border-[var(--line)] bg-white px-4 py-3 text-[var(--navy)] outline-none transition focus:border-[var(--blue)]"
              placeholder="Votre nom"
              autoComplete="name"
            />
          </label>

          <label className="block">
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Téléphone
            </span>
            <input
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              className="mt-2 w-full border border-[var(--line)] bg-white px-4 py-3 text-[var(--navy)] outline-none transition focus:border-[var(--blue)]"
              placeholder="06 XX XX XX XX"
              type="tel"
              autoComplete="tel"
            />
          </label>

          <label className="block">
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
              Note (optionnel)
            </span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="mt-2 w-full border border-[var(--line)] bg-white px-4 py-3 text-[var(--navy)] outline-none transition focus:border-[var(--blue)]"
              placeholder="Ex. dégradé bas, barbe…"
            />
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="button"
            disabled={submitting}
            onClick={submit}
            className="w-full bg-[var(--blue)] py-3.5 text-sm font-semibold tracking-wide text-white transition hover:bg-[var(--navy)] disabled:opacity-60"
          >
            {submitting ? "Envoi…" : "Confirmer le rendez-vous"}
          </button>
        </div>
      )}

      {step === "done" && (
        <div className="animate-fade-up border border-[var(--line)] bg-white px-6 py-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--blue)]">
            Confirmé
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-[0.06em] text-[var(--navy)]">
            À bientôt
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-[var(--ink-muted)]">
            Votre rendez-vous est transmis à Pythagore. Réf.{" "}
            <span className="font-medium text-[var(--navy)]">
              {confirmationId}
            </span>
          </p>
          {service && (
            <p className="mt-6 text-sm text-[var(--navy)]">
              {service.name}
              <br />
              {formatDisplayDate(date)} · {time}
            </p>
          )}
          <a
            href="/"
            className="mt-8 inline-block bg-[var(--navy)] px-6 py-3 text-sm text-white transition hover:bg-[var(--blue)]"
          >
            Retour à l&apos;accueil
          </a>
        </div>
      )}
    </div>
  );
}
