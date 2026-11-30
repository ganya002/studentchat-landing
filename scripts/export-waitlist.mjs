// Print every waitlist signup as CSV (kind,contact,createdAt), oldest first.
//   vercel env pull .env.local        # once, gets BLOB_READ_WRITE_TOKEN
//   node --env-file=.env.local scripts/export-waitlist.mjs > waitlist.csv
// Each run costs one Blob "advanced operation" per 1000 signups (the list call).
import { get, list } from "@vercel/blob";

const rows = [];
let cursor;
do {
  const page = await list({ prefix: "waitlist/", cursor, limit: 1000 });
  for (const blob of page.blobs) {
    const res = await get(blob.pathname, { access: "private" });
    rows.push(JSON.parse(await new Response(res.stream).text()));
  }
  cursor = page.hasMore ? page.cursor : undefined;
} while (cursor);

rows.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
const esc = (v) => `"${String(v).replaceAll('"', '""')}"`;
console.log("kind,contact,createdAt");
for (const r of rows) console.log([r.kind, r.contact, r.createdAt].map(esc).join(","));
console.error(`${rows.length} signups`);
