import { SALON } from "./salon";
import type { Appointment } from "@/types/appointment";

const SLOT_STEP = 15; // minutes

export function formatDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseLocalDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function isOpenDay(date: Date): boolean {
  return !SALON.hours.closedDays.includes(date.getDay());
}

export function getBookableDates(daysAhead = 21): string[] {
  const dates: string[] = [];
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  for (let i = 0; i < daysAhead; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    if (isOpenDay(d)) dates.push(formatDateISO(d));
  }
  return dates;
}

function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function fromMinutes(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function overlaps(
  startA: number,
  durationA: number,
  startB: number,
  durationB: number
) {
  const endA = startA + durationA;
  const endB = startB + durationB;
  return startA < endB && startB < endA;
}

export function getAvailableSlots(
  date: string,
  duration: number,
  appointments: Appointment[]
): string[] {
  const day = parseLocalDate(date);
  if (!isOpenDay(day)) return [];

  const open = SALON.hours.open * 60;
  const close = SALON.hours.close * 60;
  const busy = appointments.filter(
    (a) =>
      a.date === date &&
      (a.status === "pending" || a.status === "confirmed")
  );

  const now = new Date();
  const isToday = formatDateISO(now) === date;
  const nowMinutes = now.getHours() * 60 + now.getMinutes() + 30;

  const slots: string[] = [];
  for (let t = open; t + duration <= close; t += SLOT_STEP) {
    if (isToday && t < nowMinutes) continue;
    const conflict = busy.some((a) =>
      overlaps(t, duration, toMinutes(a.time), a.duration)
    );
    if (!conflict) slots.push(fromMinutes(t));
  }
  return slots;
}

export function formatDisplayDate(iso: string): string {
  const date = parseLocalDate(iso);
  return date.toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}
