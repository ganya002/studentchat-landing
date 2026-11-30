import { allow, clientKey } from "@/lib/rate-limit";
import { waitlistSchema } from "@/lib/waitlist";
import { addToWaitlist } from "@/lib/waitlist-store";

/**
 * Waitlist signup. Validates an email or a Norwegian mobile number, then
 * stores it in the private Blob store (see lib/waitlist-store.ts).
 *
 * - `website` is a honeypot: a hidden field people never fill in. If it has a
 *   value we answer as if it worked and store nothing.
 * - A repeat signup answers the same as a new one, so the endpoint doesn't
 *   reveal who is already on the list.
 * - Logs never include the contact.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Ugyldig forespørsel." }, { status: 400 });
  }

  if (typeof body === "object" && body !== null && "website" in body && (body as { website?: unknown }).website) {
    return Response.json({ ok: true });
  }

  if (!allow(clientKey(request))) {
    return Response.json({ ok: false, error: "Litt for mange forsøk. Prøv igjen om noen minutter." }, { status: 429 });
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    const error = parsed.error.issues[0]?.message ?? "Noe stemmer ikke. Prøv igjen.";
    return Response.json({ ok: false, error }, { status: 400 });
  }

  try {
    await addToWaitlist(parsed.data.contact);
  } catch (error) {
    console.error("waitlist: store failed", error instanceof Error ? error.name : "unknown");
    return Response.json({ ok: false, error: "Noe gikk galt hos oss. Prøv igjen litt senere." }, { status: 500 });
  }
  return Response.json({ ok: true });
}
