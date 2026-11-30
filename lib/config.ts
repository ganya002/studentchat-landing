/**
 * The one place the StudentChat phone number lives.
 *
 * The number is not public yet (the line only has room for a few people),
 * so it is read from the environment and left empty by default. While it is
 * empty, every call to action on the page is the waitlist. Set
 * NEXT_PUBLIC_STUDENTCHAT_NUMBER (for example "+47 xxx xx xxx") in Vercel or
 * in .env.local to switch the buttons to "Tekst StudentChat".
 */
export const STUDENTCHAT_NUMBER = (process.env.NEXT_PUBLIC_STUDENTCHAT_NUMBER ?? "").trim();

export const isNumberPublic = STUDENTCHAT_NUMBER.length > 0;

/** sms: works for iMessage on iPhone, iPad and Mac. */
export const textHref = isNumberPublic
  ? `sms:${STUDENTCHAT_NUMBER.replace(/[^\d+]/g, "")}`
  : undefined;
