import "server-only";
import { render } from "@react-email/render";
import { Resend } from "resend";
import { WaitlistWelcome, WELCOME_SUBJECT, waitlistWelcomeText } from "@/emails/waitlist-welcome";
import { APP_URL, SITE_URL } from "@/lib/site";
import type { WaitlistConfig } from "./config";
import { sha256, unsubscribeParams } from "./crypto";
import type { BetaChoice } from "./schema";

/**
 * The waitlist lives in Resend: each person is a contact in the "iOS waitlist" segment, and the
 * contact's created date is when they joined. The owner sees and manages the list, and sends the
 * TestFlight and App Store announcements as broadcasts, from the Resend dashboard.
 */

export type JoinResult = "joined" | "already" | "failed";

const clients = new Map<string, Resend>();
const client = (key: string) => {
  let c = clients.get(key);
  if (!c) clients.set(key, (c = new Resend(key)));
  return c;
};

export const unsubscribeUrl = (cfg: WaitlistConfig, email: string) => `${SITE_URL}/waitlist/unsubscribe?${unsubscribeParams(cfg.signingSecret, email)}`;

/** Log only what helps debugging, never the address itself. */
const log = (step: string, err: { name?: string; message?: string; statusCode?: number | null } | null) =>
  console.error(`waitlist: ${step} failed`, err?.name ?? "", err?.statusCode ?? "", err?.message ?? "");

export type Joiner = { email: string; beta: BetaChoice; name: string; reason: string };

export async function joinWaitlist(cfg: WaitlistConfig, { email, beta, name, reason }: Joiner): Promise<JoinResult> {
  const resend = client(cfg.resendKey);
  const properties = { wants_beta: beta, ...(reason ? { join_reason: reason } : {}) };

  // 1. Is this address already known?
  const existing = await resend.contacts.get({ email });
  let created = false;
  let rejoined = false;

  if (existing.data) {
    const inSegment = await resend.contacts.segments.list({ email });
    if (inSegment.error) {
      log("segment lookup", inSegment.error);
      return "failed";
    }
    const member = inSegment.data.data.some((s) => s.id === cfg.segmentId);
    // Already on the list: no second entry, no second email, and nothing they typed overwrites the saved entry.
    if (member && !existing.data.unsubscribed) return "already";

    if (!member) {
      const add = await resend.contacts.segments.add({ email, segmentId: cfg.segmentId });
      if (add.error) {
        log("segment add", add.error);
        return "failed";
      }
    }
    // Save their answers: a returning subscriber is turned back on; someone Resend already knew
    // from elsewhere keeps their saved name.
    const upd = await resend.contacts.update({
      email,
      ...(existing.data.unsubscribed ? { unsubscribed: false } : {}),
      ...(name && (existing.data.unsubscribed || !existing.data.first_name) ? { firstName: name } : {}),
      properties
    });
    if (upd.error) {
      log(existing.data.unsubscribed ? "resubscribe" : "contact update", upd.error);
      return "failed";
    }
    rejoined = existing.data.unsubscribed;
    if (cfg.betaSegmentId) {
      const inBeta = inSegment.data.data.some((s) => s.id === cfg.betaSegmentId);
      const change =
        beta === "yes" && !inBeta
          ? await resend.contacts.segments.add({ email, segmentId: cfg.betaSegmentId })
          : beta === "no" && inBeta
            ? await resend.contacts.segments.remove({ email, segmentId: cfg.betaSegmentId })
            : null;
      if (change?.error) log("beta segment", change.error);
    }
  } else if (existing.error && existing.error.statusCode !== 404 && existing.error.name !== "not_found") {
    log("contact lookup", existing.error);
    return "failed";
  } else {
    // 2. New address: save it in the waitlist segment.
    const add = await resend.contacts.create({
      email,
      unsubscribed: false,
      ...(name ? { firstName: name } : {}),
      properties,
      segments: [{ id: cfg.segmentId }, ...(beta === "yes" && cfg.betaSegmentId ? [{ id: cfg.betaSegmentId }] : [])]
    });
    if (add.error) {
      // Two sign-ups racing for the same address: the other one won, so this one is a duplicate.
      if (add.error.statusCode === 409) return "already";
      log("contact create", add.error);
      return "failed";
    }
    created = true;
  }

  // 3. Send the welcome email.
  const sent = await sendWelcome(cfg, email, name, beta, rejoined);
  if (!sent) {
    // Don't keep someone on the list who never heard from us. They can simply try again.
    if (created) {
      const undo = await resend.contacts.remove({ email });
      if (undo.error) log("rollback", undo.error);
    }
    return "failed";
  }
  return "joined";
}

async function sendWelcome(cfg: WaitlistConfig, email: string, name: string, beta: BetaChoice, rejoined: boolean): Promise<boolean> {
  const unsub = unsubscribeUrl(cfg, email);
  const props = { siteUrl: SITE_URL, appUrl: APP_URL, unsubscribeUrl: unsub, name, beta };
  const html = await render(<WaitlistWelcome {...props} />);
  const { error } = await client(cfg.resendKey).emails.send(
    {
      from: cfg.fromEmail,
      to: [email],
      subject: WELCOME_SUBJECT,
      html,
      text: waitlistWelcomeText(props),
      headers: {
        "List-Unsubscribe": `<${SITE_URL}/api/waitlist/unsubscribe?${unsub.split("?")[1]}>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click"
      },
      tags: [{ name: "category", value: "ios_waitlist_welcome" }]
    },
    // Same address within 24 hours: Resend returns the first send instead of sending again.
    { idempotencyKey: `ios-waitlist-welcome/${sha256(email).slice(0, 40)}${rejoined ? `/r${new Date().toISOString().slice(0, 10)}` : ""}` }
  );
  if (error) {
    // Same key, different details within 24 hours: a welcome email already went
    // out to this address, so don't send another and don't treat it as a failure.
    if (error.name === "invalid_idempotent_request") return true;
    log("welcome email", error);
    return false;
  }
  return true;
}

/** Marks the contact unsubscribed. Broadcasts from Resend skip unsubscribed contacts. */
export async function unsubscribe(cfg: WaitlistConfig, email: string): Promise<boolean> {
  const { error } = await client(cfg.resendKey).contacts.update({ email, unsubscribed: true });
  if (error && error.statusCode !== 404 && error.name !== "not_found") {
    log("unsubscribe", error);
    return false;
  }
  return true;
}
