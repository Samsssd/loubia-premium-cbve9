import Link from "next/link";
import { XCircle, RotateCcw, ChefHat } from "lucide-react";

export const metadata = {
  title: "Paiement annulé — Loubia",
  description: "Votre paiement a été annulé. Vous pouvez réessayer à tout moment.",
};

export default function AnnulePage() {
  return (
    <div className="bg-paper flex min-h-[80vh] items-center justify-center px-6 py-20">
      <div className="max-w-md text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
          <XCircle className="h-8 w-8" />
        </span>

        <h1 className="mt-6 font-display text-4xl text-espresso text-balance">
          Paiement annulé
        </h1>

        <p className="mt-4 text-mocha text-pretty">
          Aucun montant n'a été débité. La recette vous attend toujours — vous
          pouvez réessayer quand vous le souhaitez, la porte reste ouverte.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/paiement"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-terracotta px-6 py-3.5 font-semibold text-cream transition hover:bg-ember"
          >
            <RotateCcw className="h-5 w-5" />
            Réessayer le paiement
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-parchment bg-cream px-6 py-3.5 font-semibold text-espresso transition hover:bg-sand"
          >
            <ChefHat className="h-5 w-5" />
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
