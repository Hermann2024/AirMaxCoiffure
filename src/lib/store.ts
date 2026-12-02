import { promises as fs } from "fs";
import path from "path";
import type { Appointment } from "@/types/appointment";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "appointments.json");

async function ensureFile() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.access(FILE);
  } catch {
    await fs.writeFile(FILE, "[]", "utf8");
  }
}

export async function readAppointments(): Promise<Appointment[]> {
  await ensureFile();
  const raw = await fs.readFile(FILE, "utf8");
  try {
    return JSON.parse(raw) as Appointment[];
  } catch {
    return [];
  }
}

export async function writeAppointments(items: Appointment[]) {
  await ensureFile();
  await fs.writeFile(FILE, JSON.stringify(items, null, 2), "utf8");
}

export async function addAppointment(item: Appointment) {
  const items = await readAppointments();
  items.push(item);
  await writeAppointments(items);
  return item;
}

export async function updateAppointment(
  id: string,
  patch: Partial<Appointment>
): Promise<Appointment | null> {
  const items = await readAppointments();
  const index = items.findIndex((a) => a.id === id);
  if (index === -1) return null;
  items[index] = { ...items[index], ...patch };
  await writeAppointments(items);
  return items[index];
}
