import { z } from "zod";

// Shared by the form (for instant feedback) and the server (the check that counts).
export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Enter your email address.")
  .max(254, "That email address is too long.")
  .pipe(z.email({ message: "Enter a full email address, like name@example.com." }));

export const waitlistSchema = z.object({
  email: emailSchema,
  /** Empty when Turnstile isn't configured. The server decides whether it's required. */
  turnstileToken: z.string().max(2048).optional().default(""),
  /** Honeypot: people never see or fill this field. */
  company: z.string().max(200).optional().default(""),
  /** Milliseconds the form was open before sending. Bots tend to post instantly. */
  elapsed: z.number().int().min(0).max(86_400_000).optional().default(0)
});

export type WaitlistInput = z.input<typeof waitlistSchema>;
