"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { Review } from "@/types/review";

function Stars({
  value,
  onChange,
  size = "md",
}: {
  value: number;
  onChange?: (n: number) => void;
  size?: "sm" | "md";
}) {
  const cls = size === "sm" ? "text-sm" : "text-2xl";
  return (
    <div className={`flex gap-1 ${cls}`} role={onChange ? "radiogroup" : undefined}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          disabled={!onChange}
          onClick={() => onChange?.(n)}
          aria-label={`${n} étoile${n > 1 ? "s" : ""}`}
          className={`leading-none transition ${
            onChange ? "cursor-pointer hover:scale-110" : "cursor-default"
          } ${n <= value ? "text-[var(--blue)]" : "text-[var(--line)]"}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function load() {
    try {
      const res = await fetch("/api/reviews", { cache: "no-store" });
      const data = await res.json();
      setReviews(data.reviews || []);
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    load();
  }, []);

  const average =
    reviews.length === 0
      ? 0
      : Math.round(
          (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10
        ) / 10;

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author, rating, comment }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur");
      setAuthor("");
      setComment("");
      setRating(5);
      setDone(true);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="avis" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--blue)]">
              Avis clients
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl tracking-[0.06em] text-[var(--navy)] md:text-5xl">
              Ce qu&apos;ils en disent
            </h2>
          </div>
          {reviews.length > 0 && (
            <p className="text-[var(--ink-muted)]">
              <span className="font-[family-name:var(--font-display)] text-3xl text-[var(--navy)]">
                {average}
              </span>
              <span className="mx-2 text-[var(--blue)]">★</span>
              sur 5 · {reviews.length} avis
            </p>
          )}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <ul className="space-y-4">
            {reviews.length === 0 ? (
              <li className="border border-dashed border-[var(--line)] px-5 py-10 text-center text-sm text-[var(--ink-muted)]">
                Soyez le premier à laisser un avis.
              </li>
            ) : (
              reviews.slice(0, 12).map((r) => (
                <li
                  key={r.id}
                  className="border-b border-[var(--line)] pb-5 last:border-0"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium text-[var(--navy)]">{r.author}</p>
                    <Stars value={r.rating} size="sm" />
                  </div>
                  <p className="mt-2 text-[var(--ink-muted)] leading-relaxed">
                    {r.comment}
                  </p>
                  <p className="mt-2 text-xs text-[var(--ink-muted)]/70">
                    {new Date(r.createdAt).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </li>
              ))
            )}
          </ul>

          <form
            onSubmit={submit}
            className="border border-[var(--line)] bg-[var(--background)] p-6 md:p-8"
          >
            <h3 className="font-[family-name:var(--font-display)] text-2xl tracking-[0.06em] text-[var(--navy)]">
              Laisser un avis
            </h3>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Votre retour aide le salon à s&apos;améliorer.
            </p>

            {done ? (
              <div className="mt-8 border border-[var(--blue)]/30 bg-white px-5 py-8 text-center">
                <p className="text-xs uppercase tracking-[0.25em] text-[var(--blue)]">
                  Merci
                </p>
                <p className="mt-2 text-[var(--navy)]">
                  Votre avis a bien été publié.
                </p>
                <button
                  type="button"
                  onClick={() => setDone(false)}
                  className="mt-5 text-sm text-[var(--blue)] hover:underline"
                >
                  Écrire un autre avis
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                    Note
                  </span>
                  <div className="mt-2">
                    <Stars value={rating} onChange={setRating} />
                  </div>
                </label>

                <label className="block">
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                    Votre prénom
                  </span>
                  <input
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    required
                    maxLength={40}
                    className="mt-2 w-full border border-[var(--line)] bg-white px-4 py-3 text-[var(--navy)] outline-none transition focus:border-[var(--blue)]"
                    placeholder="Ex. Amine"
                  />
                </label>

                <label className="block">
                  <span className="text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                    Votre avis
                  </span>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    rows={4}
                    maxLength={600}
                    className="mt-2 w-full border border-[var(--line)] bg-white px-4 py-3 text-[var(--navy)] outline-none transition focus:border-[var(--blue)]"
                    placeholder="Comment s'est passé votre passage au salon ?"
                  />
                </label>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[var(--navy)] py-3.5 text-sm font-semibold tracking-wide text-white transition hover:bg-[var(--blue)] disabled:opacity-60"
                >
                  {submitting ? "Envoi…" : "Publier mon avis"}
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
