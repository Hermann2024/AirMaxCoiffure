import { promises as fs } from "fs";
import path from "path";
import type { Review } from "@/types/review";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "reviews.json");

async function ensureFile() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.access(FILE);
  } catch {
    await fs.writeFile(FILE, "[]", "utf8");
  }
}

export async function readReviews(): Promise<Review[]> {
  await ensureFile();
  const raw = await fs.readFile(FILE, "utf8");
  try {
    return JSON.parse(raw) as Review[];
  } catch {
    return [];
  }
}

export async function addReview(item: Review) {
  const items = await readReviews();
  items.unshift(item);
  await fs.writeFile(FILE, JSON.stringify(items, null, 2), "utf8");
  return item;
}
