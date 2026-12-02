import { NextResponse } from "next/server";
import { updateAppointment } from "@/lib/store";
import type { AppointmentStatus } from "@/types/appointment";

const ALLOWED: AppointmentStatus[] = [
  "pending",
  "confirmed",
  "cancelled",
  "done",
];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  let body: { status?: AppointmentStatus };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON invalide" }, { status: 400 });
  }

  if (!body.status || !ALLOWED.includes(body.status)) {
    return NextResponse.json({ error: "Statut invalide" }, { status: 400 });
  }

  const updated = await updateAppointment(id, { status: body.status });
  if (!updated) {
    return NextResponse.json({ error: "Introuvable" }, { status: 404 });
  }

  return NextResponse.json({ appointment: updated });
}
