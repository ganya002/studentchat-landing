import "server-only";

import { createHash } from "node:crypto";

import { BlobError, put } from "@vercel/blob";

/**
 * Waitlist signups live in the private Vercel Blob store
 * "studentchat-waitlist" (Stockholm, arn1), one JSON file per contact:
 *
 *   waitlist/<sha256 of the normalised contact>.json
 *   { "kind": "email" | "phone", "contact": "...", "createdAt": "ISO-8601" }
 *
 * The file name is a hash so the same contact always lands on the same path,
 * and Blob refuses to overwrite it: that is the dedupe. Nothing else is
 * stored (no IP, no user agent). Credentials come from BLOB_READ_WRITE_TOKEN,
 * which Vercel set when the store was connected to the project.
 */
export const WAITLIST_PREFIX = "waitlist/";

export type Contact = { kind: "email" | "phone"; value: string };

export function waitlistPath(contact: Contact) {
  return `${WAITLIST_PREFIX}${createHash("sha256").update(contact.value).digest("hex")}.json`;
}

/** Returns "added" for a new signup and "exists" when the contact is already on the list. */
export async function addToWaitlist(contact: Contact): Promise<"added" | "exists"> {
  const body = JSON.stringify({ kind: contact.kind, contact: contact.value, createdAt: new Date().toISOString() });
  try {
    await put(waitlistPath(contact), body, {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: "application/json",
    });
    return "added";
  } catch (error) {
    if (error instanceof BlobError && /already exists/i.test(error.message)) return "exists";
    throw error;
  }
}
