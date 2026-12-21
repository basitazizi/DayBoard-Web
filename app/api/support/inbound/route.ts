import "server-only";
import { Resend } from "resend";

/**
 * Resend calls this when a message arrives at the support inbox. After checking the signature,
 * it forwards the message to the owner's private address, which is read from server settings
 * only and never appears on the site. Replies are best sent from the Resend inbox, so they go
 * out from the support address.
 */
export const dynamic = "force-dynamic";

const MAX_BODY = 256 * 1024;

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY ?? "";
  const secret = process.env.SUPPORT_WEBHOOK_SECRET ?? "";
  const forwardTo = process.env.SUPPORT_FORWARD_TO ?? "";
  if (!apiKey || !secret || !forwardTo) return new Response("Not configured", { status: 503 });

  const payload = await req.text();
  if (payload.length > MAX_BODY) return new Response("Too large", { status: 413 });

  const resend = new Resend(apiKey);
  let event;
  try {
    event = resend.webhooks.verify({
      payload,
      headers: {
        id: req.headers.get("svix-id") ?? "",
        timestamp: req.headers.get("svix-timestamp") ?? "",
        signature: req.headers.get("svix-signature") ?? ""
      },
      webhookSecret: secret
    });
  } catch {
    return new Response("Invalid signature", { status: 401 });
  }

  if (event.type !== "inbox.email.received") return new Response(null, { status: 204 });

  const { inbox_id, thread_id, email_id } = event.data;
  const { error } = await resend.inboxes.threads.emails.forward(
    {
      inboxId: inbox_id,
      threadId: thread_id,
      emailId: email_id,
      to: forwardTo,
      text: "New message to DayBoard support. To reply from the support address, open the DayBoard Support inbox in Resend."
    },
    // Resend retries a webhook it thinks failed; the key stops a second copy.
    { idempotencyKey: `support-forward/${email_id}` }
  );
  if (error) {
    console.error("support: forward failed", error.name ?? "", error.message ?? "");
    return new Response("Forward failed", { status: 502 });
  }
  return new Response(null, { status: 204 });
}
