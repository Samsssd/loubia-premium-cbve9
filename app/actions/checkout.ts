"use server";

import { auth } from "@clerk/nextjs/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import { createServerClient } from "@/lib/supabase/server";
import { TABLES } from "@/lib/supabase/tables";

export type CheckoutResult = { url?: string; error?: string };

export async function createCheckoutSession(): Promise<CheckoutResult> {
  const { userId } = await auth();
  if (!userId) {
    return { error: "Vous devez être connecté pour accéder au paiement." };
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

  const h = await headers();
  const origin =
    process.env.NEXT_PUBLIC_APP_URL ?? h.get("origin") ?? `https://${h.get("host")}`;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: 5000, // 50.00 EUR
          product_data: {
            name: "La Recette Secrète — Loubia Algérienne",
            description:
              "Accès à vie à la recette complète de la loubia algérienne et à votre liste de courses personnelle.",
          },
        },
      },
    ],
    success_url: `${origin}/merci?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/annule`,
    client_reference_id: userId,
    metadata: { user_id: userId },
  });

  // Record the pending order against this user.
  const supabase = createServerClient();
  await supabase.from(TABLES.orders).insert({
    stripe_session_id: session.id,
    status: "pending",
    user_id: userId,
  });

  return { url: session.url ?? undefined };
}
