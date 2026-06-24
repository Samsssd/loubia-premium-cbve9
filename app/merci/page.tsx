import { redirect } from "next/navigation";
import MerciClient from "@/components/paiement/MerciClient";
import { verifyAndConfirmPayment } from "@/lib/payment";

export const metadata = {
  title: "Merci — Loubia",
  description: "Paiement confirmé. Votre accès à la recette de loubia est déverrouillé.",
};

export default async function MerciPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const sp = await searchParams;
  const sessionId = sp.session_id;

  // No session id → nothing to confirm; send to the offer page.
  if (!sessionId) {
    redirect("/paiement");
  }

  // Verify the Stripe session was actually paid and record it.
  let confirmed = false;
  try {
    confirmed = await verifyAndConfirmPayment(sessionId);
  } catch {
    confirmed = false;
  }

  return <MerciClient confirmed={confirmed} />;
}
