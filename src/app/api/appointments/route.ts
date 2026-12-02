import { NextResponse } from "next/server";
import { getService } from "@/lib/salon";
import { getAvailableSlots } from "@/lib/slots";
import { addAppointment, readAppointments } from "@/lib/store";
import type { Appointment, CreateAppointmentInput } from "@/types/appointment";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");
  const serviceId = searchParams.get("serviceId");
  const slotsOnly = searchParams.get("slots") === "1";

  const appointments = await readAppointments();

  if (slotsOnly && date && serviceId) {
    const service = getService(serviceId);
    if (!service) {
      return NextResponse.json({ error: "Service inconnu" }, { status: 400 });
    }
    const slots = getAvailableSlots(date, service.duration, appointments);
    return NextResponse.json({ slots });
  }

  const sorted = [...appointments].sort((a, b) => {
    const ka = `${a.date}T${a.time}`;
    const kb = `${b.date}T${b.time}`;
    return ka.localeCompare(kb);
  });

  return NextResponse.json({ appointments: sorted });
}

export async function POST(request: Request) {
  let body: CreateAppointmentInput;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON invalide" }, { status: 400 });
  }

  const { serviceId, date, time, clientName, clientPhone, note } = body;

  if (!serviceId || !date || !time || !clientName?.trim() || !clientPhone?.trim()) {
    return NextResponse.json(
      { error: "Tous les champs obligatoires doivent être remplis." },
      { status: 400 }
    );
  }

  const service = getService(serviceId);
  if (!service) {
    return NextResponse.json({ error: "Service inconnu" }, { status: 400 });
  }

  const appointments = await readAppointments();
  const slots = getAvailableSlots(date, service.duration, appointments);
  if (!slots.includes(time)) {
    return NextResponse.json(
      { error: "Ce créneau n'est plus disponible." },
      { status: 409 }
    );
  }

  const appointment: Appointment = {
    id: crypto.randomUUID(),
    serviceId: service.id,
    serviceName: service.name,
    duration: service.duration,
    price: service.price,
    date,
    time,
    clientName: clientName.trim(),
    clientPhone: clientPhone.trim(),
    note: note?.trim() || undefined,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  await addAppointment(appointment);
  return NextResponse.json({ appointment }, { status: 201 });
}
