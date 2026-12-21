import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

const sign = (secret: string, email: string) => createHmac("sha256", secret).update(`unsubscribe:${email}`).digest("base64url").slice(0, 32);

/** Query string for a personal unsubscribe link: ?e=<email, base64url>&t=<signature>. Never expires. */
export function unsubscribeParams(secret: string, email: string) {
  return new URLSearchParams({ e: Buffer.from(email, "utf8").toString("base64url"), t: sign(secret, email) }).toString();
}

/** Returns the email if the link is genuine, otherwise null. */
export function verifyUnsubscribe(secret: string, e: unknown, t: unknown): string | null {
  if (typeof e !== "string" || typeof t !== "string" || e.length > 400 || !/^[A-Za-z0-9_-]{32}$/.test(t)) return null;
  let email: string;
  try {
    email = Buffer.from(e, "base64url").toString("utf8");
  } catch {
    return null;
  }
  if (!email.includes("@") || email.length > 254) return null;
  const want = Buffer.from(sign(secret, email));
  const got = Buffer.from(t);
  return want.length === got.length && timingSafeEqual(want, got) ? email : null;
}
