import "server-only";
import { waitlistConfig } from "./config";
import { isTokenShape, sha256 } from "./crypto";
import { isSameOrigin } from "./request";
import { callRpc } from "./services";

/** Handles the Confirm and Remove buttons. Links in emails open a page; only the button press changes anything. */
export async function tokenAction(req: Request, fn: "waitlist_confirm" | "waitlist_remove", page: string) {
  const back = (status: string) => Response.redirect(new URL(`${page}?status=${status}`, req.url), 303);
  const cfg = waitlistConfig();
  if (!cfg) return back("closed");
  if (!isSameOrigin(req)) return back("error");
  const form = await req.formData().catch(() => null);
  const token = form?.get("token");
  if (!isTokenShape(token)) return back("invalid");
  try {
    const ok = await callRpc<boolean>(cfg, fn, { [fn === "waitlist_confirm" ? "p_confirm_token_hash" : "p_remove_token_hash"]: sha256(token) });
    return back(ok ? "done" : "invalid");
  } catch {
    return back("error");
  }
}
