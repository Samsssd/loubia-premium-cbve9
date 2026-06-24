import { auth } from "@clerk/nextjs/server";
import Stripe from "stripe";
import { createServerClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";

// Returns the current Clerk user id (server-side), or null.
export async function getCurrentUserId(): Promise<string | null> {
  const { userId } = await auth();
  return userId;
}

// Has this user completed a paid order?
export async function hasUserPaid(userId: string): Promise<boolean> {
  if (!userId) return false;
  const supabase = createServerClient();
  const { data } = await supabase
    .from(TABLES.orders)
    .select("id, status")
    .eq("user_id", userId)
    .in("status", ["paid", "complete"])
    .limit(1);
  return (data?.length ?? 0) > 0;
}

// After returning from Stripe, verify the session was actually paid and
// mark the matching order as paid. Returns true if payment was confirmed.
// (Webhooks are not available in this environment, so we verify on return.)
export async function verifyAndConfirmPayment(sessionId: string): Promise<boolean> {
  const { userId } = await auth();
  if (!userId) return false;

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
  const session = await stripe.checkout.sessions.retrieve(sessionId);

  if (session.payment_status === "paid") {
    const supabase = createServerClient();
    await supabase
      .from(TABLES.orders)
      .update({ status: "paid" })
      .eq("stripe_session_id", sessionId)
      .eq("user_id", userId);
    return true;
  }
  return false;
}
