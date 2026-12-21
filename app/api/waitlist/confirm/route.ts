import { tokenAction } from "@/lib/waitlist/token-action";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = (req: Request) => tokenAction(req, "waitlist_confirm", "/ios-waitlist/confirm");
