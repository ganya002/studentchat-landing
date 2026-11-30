import { z } from "zod";

/** Norwegian mobile: optional +47 / 0047, then 8 digits starting with 4 or 9. */
const NORWEGIAN_MOBILE = /^(?:\+47|0047)?[49]\d{7}$/;

export const waitlistSchema = z.object({
  contact: z
    .string({ error: "Skriv inn e-post eller mobilnummer." })
    .trim()
    .min(1, "Skriv inn e-post eller mobilnummer.")
    .max(254, "Det ble litt langt. Prøv igjen.")
    .transform((value, ctx) => {
      const phone = value.replace(/[\s().-]/g, "");
      if (NORWEGIAN_MOBILE.test(phone)) {
        return { kind: "phone" as const, value: phone.replace(/^0047/, "+47") };
      }
      if (z.email().safeParse(value).success) {
        return { kind: "email" as const, value: value.toLowerCase() };
      }
      ctx.addIssue({
        code: "custom",
        message: "Det ser ikke ut som en e-post eller et norsk mobilnummer.",
      });
      return z.NEVER;
    }),
});

export type WaitlistInput = z.input<typeof waitlistSchema>;
