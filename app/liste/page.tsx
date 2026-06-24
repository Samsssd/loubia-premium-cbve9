import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { hasUserPaid } from "@/lib/payment";
import ShoppingListClient from "@/components/liste/ShoppingListClient";

export const metadata = {
  title: "Ma liste de courses — Loubia",
  description:
    "Composez votre liste de courses personnelle pour la loubia algérienne. Enregistrée sur votre compte, accessible à tout moment.",
};

export default async function ListePage() {
  const { userId } = await auth();
  if (!userId) redirect("/paiement");

  const paid = await hasUserPaid(userId);
  if (!paid) redirect("/paiement");

  return <ShoppingListClient />;
}
