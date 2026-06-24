"use server";

import { auth } from "@clerk/nextjs/server";
import { hasUserPaid } from "@/lib/payment";

// Client-callable status used by the header to show/hide paywall locks.
export async function checkPaidStatus(): Promise<{
  paid: boolean;
  signedIn: boolean;
}> {
  const { userId } = await auth();
  if (!userId) return { paid: false, signedIn: false };
  const paid = await hasUserPaid(userId);
  return { paid, signedIn: true };
}
