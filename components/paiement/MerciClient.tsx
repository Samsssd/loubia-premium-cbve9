"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ChefHat, ArrowRight, PartyPopper } from "lucide-react";

export default function MerciClient({ confirmed }: { confirmed: boolean }) {
  // Auto-redirect to the recipe after a short celebration pause.
  useEffect(() => {
    if (!confirmed) return;
    const t = setTimeout(() => {
      window.location.href = "/recette";
    }, 4000);
    return () => clearTimeout(t);
  }, [confirmed]);

  if (!confirmed) {
    return (
      <div className="bg-paper flex min-h-[80vh] items-center justify-center px-6 py-20">
        <div className="max-w-md text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
            <ChefHat className="h-8 w-8" />
          </span>
          <h1 className="mt-6 font-display text-3xl text-espresso">
            Vérification du paiement…
          </h1>
          <p className="mt-3 text-mocha">
            Nous confirmons votre paiement. Si cette page persiste, votre
            paiement est peut-être encore en cours de traitement — réessayez
            dans un instant.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/recette"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-3 font-semibold text-cream transition hover:bg-ember"
            >
              Réessayer d'accéder à la recette
            </Link>
            <Link
              href="/paiement"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-parchment bg-cream px-5 py-3 font-semibold text-espresso transition hover:bg-sand"
            >
              Retour au paiement
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-paper flex min-h-[80vh] items-center justify-center px-6 py-20">
      <div className="max-w-lg text-center">
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-olive text-cream"
        >
          <Check className="h-10 w-10" strokeWidth={3} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-saffron/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
            <PartyPopper className="h-3.5 w-3.5" /> Paiement confirmé
          </span>

          <h1 className="mt-5 font-display text-5xl text-espresso text-balance">
            Merci ! La recette est à vous.
          </h1>

          <p className="mt-4 text-lg text-mocha text-pretty">
            Votre accès à vie est déverrouillé. Vous allez être redirigé vers la
            recette dans quelques instants…
          </p>

          <Link
            href="/recette"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-terracotta px-7 py-4 text-base font-semibold text-cream shadow-lg shadow-terracotta/20 transition hover:bg-ember"
          >
            <ChefHat className="h-5 w-5" />
            Découvrir la recette maintenant
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
