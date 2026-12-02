"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import type { Appointment, AppointmentStatus } from "@/types/appointment";
import { SALON } from "@/lib/salon";
import { formatDateISO, formatDisplayDate } from "@/lib/slots";
import { Logo } from "./Logo";

const STATUS_LABEL: Record<AppointmentStatus, string> = {
  pending: "Nouveau",
  confirmed: "Confirmé",
  cancelled: "Annulé",
  done: "Terminé",
};

export function TabletDashboard() {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<"today" | "upcoming" | "all">("today");
  const [now, setNow] = useState(() => new Date());
  const [flash, setFlash] = useState<string | null>(null);
  const knownIdsRef = useRef<Set<string>>(new Set());
  const primedRef = useRef(false);

  const today = formatDateISO(now);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/appointments", { cache: "no-store" });
      const data = await res.json();
      const list: Appointment[] = data.appointments || [];

      if (primedRef.current) {
        const newcomers = list.filter(
          (a) =>
            !knownIdsRef.current.has(a.id) &&
            (a.status === "pending" || a.status === "confirmed")
        );
        if (newcomers.length > 0) {
          const latest = newcomers[newcomers.length - 1];
          setFlash(`Nouveau RDV · ${latest.clientName} · ${latest.time}`);
          if (typeof window !== "undefined" && "Notification" in window) {
            if (Notification.permission === "granted") {
              new Notification("AirMax — Nouveau rendez-vous", {
                body: `${latest.clientName} · ${latest.serviceName} · ${latest.time}`,
              });
            }
          }
        }
      }

      knownIdsRef.current = new Set(list.map((a) => a.id));
      primedRef.current = true;
      setAppointments(list);
    } catch {
      /* ignore transient network errors */
    }
  }, []);

  useEffect(() => {
    if (!unlocked) return;
    load();
    const poll = setInterval(load, 5000);
    const clock = setInterval(() => setNow(new Date()), 30000);
    return () => {
      clearInterval(poll);
      clearInterval(clock);
    };
  }, [unlocked, load]);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 6000);
    return () => clearTimeout(t);
  }, [flash]);

  async function setStatus(id: string, status: AppointmentStatus) {
    const res = await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? data.appointment : a))
      );
    }
  }

  const filtered = useMemo(() => {
    return appointments.filter((a) => {
      if (filter === "today") return a.date === today && a.status !== "cancelled";
      if (filter === "upcoming")
        return a.date >= today && a.status !== "cancelled" && a.status !== "done";
      return true;
    });
  }, [appointments, filter, today]);

  const pendingCount = appointments.filter(
    (a) => a.status === "pending" && a.date >= today
  ).length;

  function unlock(e: FormEvent) {
    e.preventDefault();
    if (pin === SALON.tabletPin) {
      setUnlocked(true);
      setPinError(false);
      if (typeof window !== "undefined" && "Notification" in window) {
        Notification.requestPermission().catch(() => undefined);
      }
    } else {
      setPinError(true);
    }
  }

  if (!unlocked) {
    return (
      <div className="flex min-h-[100svh] items-center justify-center bg-[var(--navy)] px-5">
        <form
          onSubmit={unlock}
          className="w-full max-w-sm animate-fade-up text-center"
        >
          <div className="mb-8 flex justify-center">
            <Logo invert showWordmark size={64} />
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-[0.1em] text-white">
            Tablette salon
          </h1>
          <p className="mt-2 text-sm text-white/55">
            Accès réservé · {SALON.owner}
          </p>
          <input
            type="password"
            inputMode="numeric"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Code PIN"
            className="mt-8 w-full border border-white/20 bg-white/5 px-4 py-4 text-center text-2xl tracking-[0.4em] text-white outline-none focus:border-[var(--blue-bright)]"
            autoFocus
          />
          {pinError && (
            <p className="mt-3 text-sm text-red-300">Code incorrect</p>
          )}
          <button
            type="submit"
            className="mt-6 w-full bg-[var(--blue)] py-3.5 text-sm font-semibold tracking-wide text-white"
          >
            Entrer
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-[100svh] bg-[var(--navy)] text-white">
      {flash && (
        <div className="animate-slide-down fixed inset-x-0 top-0 z-50 bg-[var(--blue)] px-5 py-4 text-center text-sm font-medium shadow-lg">
          {flash}
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[var(--navy)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <Logo invert size={40} />
          <div className="text-right">
            <p className="font-[family-name:var(--font-display)] text-2xl tracking-wider">
              {now.toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
            <p className="text-xs capitalize text-white/50">
              {now.toLocaleDateString("fr-FR", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </p>
          </div>
        </div>

        <div className="mx-auto flex max-w-5xl gap-2 px-5 pb-4">
          {(
            [
              ["today", "Aujourd'hui"],
              ["upcoming", "À venir"],
              ["all", "Tous"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`px-4 py-2 text-sm transition ${
                filter === id
                  ? "bg-white text-[var(--navy)]"
                  : "bg-white/5 text-white/70 hover:bg-white/10"
              }`}
            >
              {label}
              {id === "upcoming" && pendingCount > 0 && (
                <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center bg-[var(--blue)] px-1.5 text-xs text-white">
                  {pendingCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-4 px-5 py-6">
        {filtered.length === 0 ? (
          <div className="border border-dashed border-white/15 px-6 py-16 text-center text-white/45">
            Aucun rendez-vous pour cette vue.
          </div>
        ) : (
          filtered.map((a) => (
            <article
              key={a.id}
              className={`border border-white/10 bg-white/[0.04] p-5 transition ${
                a.status === "pending"
                  ? "ring-1 ring-[var(--blue-bright)]"
                  : ""
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-[family-name:var(--font-display)] text-3xl tracking-wider text-white">
                      {a.time}
                    </span>
                    <span
                      className={`px-2 py-1 text-[10px] uppercase tracking-[0.2em] ${
                        a.status === "pending"
                          ? "bg-[var(--blue)] text-white"
                          : a.status === "confirmed"
                            ? "bg-white text-[var(--navy)]"
                            : a.status === "done"
                              ? "bg-white/20 text-white/80"
                              : "bg-red-500/80 text-white"
                      }`}
                    >
                      {STATUS_LABEL[a.status]}
                    </span>
                  </div>
                  <h2 className="mt-2 text-xl font-medium">{a.clientName}</h2>
                  <p className="mt-1 text-sm text-white/60">
                    {a.serviceName} · {a.duration} min · {a.price}&nbsp;€
                  </p>
                  <p className="mt-1 text-sm text-white/45">
                    {a.date === today
                      ? "Aujourd'hui"
                      : formatDisplayDate(a.date)}{" "}
                    ·{" "}
                    <a href={`tel:${a.clientPhone}`} className="hover:text-white">
                      {a.clientPhone}
                    </a>
                  </p>
                  {a.note && (
                    <p className="mt-3 text-sm italic text-white/55">
                      « {a.note} »
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {a.status === "pending" && (
                    <button
                      type="button"
                      onClick={() => setStatus(a.id, "confirmed")}
                      className="bg-[var(--blue)] px-4 py-2.5 text-sm font-medium"
                    >
                      Confirmer
                    </button>
                  )}
                  {(a.status === "pending" || a.status === "confirmed") && (
                    <>
                      <button
                        type="button"
                        onClick={() => setStatus(a.id, "done")}
                        className="bg-white px-4 py-2.5 text-sm font-medium text-[var(--navy)]"
                      >
                        Terminé
                      </button>
                      <button
                        type="button"
                        onClick={() => setStatus(a.id, "cancelled")}
                        className="border border-white/25 px-4 py-2.5 text-sm text-white/70 hover:border-red-400 hover:text-red-300"
                      >
                        Annuler
                      </button>
                    </>
                  )}
                </div>
              </div>
            </article>
          ))
        )}
      </main>
    </div>
  );
}
