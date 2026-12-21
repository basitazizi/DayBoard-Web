import "server-only";
import { createHash, createHmac, randomBytes } from "node:crypto";

export const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");
export const hmac = (secret: string, s: string) => createHmac("sha256", secret).update(s).digest("hex");
export const newToken = () => randomBytes(32).toString("base64url");

/** Stable per email, so every email's remove link keeps working. */
export const removeTokenFor = (secret: string, email: string) => hmac(secret, `remove:${email}`).slice(0, 43);

/** Tokens we issue are 43 url-safe characters. Reject anything else before touching the database. */
export const isTokenShape = (t: unknown): t is string => typeof t === "string" && /^[A-Za-z0-9_-]{43}$/.test(t);
