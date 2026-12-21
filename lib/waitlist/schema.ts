import { z } from "zod";

// Shared by the form (for instant feedback) and the server (the check that counts).
const noControl = (s: string) => !/[\u0000-\u001f\u007f<>]/.test(s);

export const waitlistSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "That email address is too long.")
    .pipe(z.email({ message: "Enter a valid email address, like name@example.com." })),
  firstName: z
    .string()
    .trim()
    .max(50, "Keep your first name under 50 characters.")
    .refine(noControl, "Use letters, spaces and simple punctuation.")
    .optional()
    .default(""),
  consent: z.literal(true, { message: "Tick the box so we can email you about the beta." }),
  turnstileToken: z.string().min(1, "Complete the security check.").max(2048),
  /** Honeypot: people never see or fill this field. */
  company: z.string().max(0).optional().default("")
});

export type WaitlistInput = z.input<typeof waitlistSchema>;
