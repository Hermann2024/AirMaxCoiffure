import { NextResponse } from "next/server";
import { addReview, readReviews } from "@/lib/reviews-store";
import type { CreateReviewInput, Review } from "@/types/review";

export async function GET() {
  const reviews = await readReviews();
  const sorted = [...reviews].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  return NextResponse.json({ reviews: sorted });
}

export async function POST(request: Request) {
  let body: CreateReviewInput;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON invalide" }, { status: 400 });
  }

  const author = body.author?.trim();
  const comment = body.comment?.trim();
  const rating = Number(body.rating);

  if (!author || !comment) {
    return NextResponse.json(
      { error: "Nom et avis sont obligatoires." },
      { status: 400 }
    );
  }

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json(
      { error: "La note doit être entre 1 et 5." },
      { status: 400 }
    );
  }

  if (comment.length > 600) {
    return NextResponse.json(
      { error: "Avis trop long (600 caractères max)." },
      { status: 400 }
    );
  }

  const review: Review = {
    id: crypto.randomUUID(),
    author,
    rating,
    comment,
    createdAt: new Date().toISOString(),
  };

  await addReview(review);
  return NextResponse.json({ review }, { status: 201 });
}
