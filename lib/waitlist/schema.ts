import { z } from "zod";

// Shared by the form (for instant feedback) and the server (the check that counts).
export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Enter your email address.")
  .max(254, "That email address is too long.")
  .pipe(z.email({ message: "Enter a full email address, like name@example.com." }));

// No control characters, angle brackets or links in the free-text fields.
const plain = (s: string) => !/[\u0000-\u001f\u007f<>]|https?:\/\//i.test(s);

export const nameSchema = z
  .string()
  .trim()
  .max(50, "Keep your name under 50 characters.")
  .refine(plain, "Use letters, spaces and simple punctuation in your name.");

export const reasonSchema = z
  .string()
  .trim()
  .max(280, "Keep it under 280 characters.")
  .refine((s) => plain(s.replace(/\n/g, " ")), "Leave out links and special characters.");

/** Required: "yes" to get a TestFlight invite, "no" to hear only at App Store launch. */
export const BETA_MESSAGE = "Choose one: test the beta, or wait for launch.";
export const betaSchema = z.enum(["yes", "no"], { message: BETA_MESSAGE });
export type BetaChoice = z.infer<typeof betaSchema>;

export const waitlistSchema = z.object({
  email: emailSchema,
  beta: betaSchema,
  /** Optional. Used to greet them by name. */
  name: nameSchema.optional().default(""),
  /** Optional. Why they're joining, for the owner to read in Resend. */
  reason: reasonSchema.optional().default(""),
  /** Empty when Turnstile isn't configured. The server decides whether it's required. */
  turnstileToken: z.string().max(2048).optional().default(""),
  /** Honeypot: people never see or fill this field. */
  company: z.string().max(200).optional().default(""),
  /** Milliseconds the form was open before sending. Bots tend to post instantly. */
  elapsed: z.number().int().min(0).max(86_400_000).optional().default(0)
});

export type WaitlistInput = z.input<typeof waitlistSchema>;
