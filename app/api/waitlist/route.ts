import { waitlistSchema } from "@/lib/waitlist";

/**
 * Waitlist stub. Validates an email or a Norwegian mobile number and answers
 * as if it was saved, but stores nothing.
 *
 * TODO(storage): persist `parsed.data.contact` before going live, e.g. a
 * Vercel Marketplace Postgres/Upstash table with a unique index on `value`
 * and a `created_at` column. Keep only the contact itself (most users are
 * under 18): no IP, no user agent.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Ugyldig forespørsel." }, { status: 400 });
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    const error = parsed.error.issues[0]?.message ?? "Noe stemmer ikke. Prøv igjen.";
    return Response.json({ ok: false, error }, { status: 400 });
  }

  // Nothing is persisted yet. See the TODO above.
  return Response.json({ ok: true, kind: parsed.data.contact.kind, stored: false });
}
