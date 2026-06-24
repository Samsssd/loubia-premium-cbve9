"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Lock, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";
import RecipeBowl from "@/components/RecipeBowl";

const marqueeItems = [
  "Recette secrète",
  "Loubia algérienne",
  "Transmise depuis 3 générations",
  "Accès à vie",
  "50 €",
  "Jamais écrite — jusqu'ici",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      {/* Marquee strip */}
      <div className="border-b border-parchment/60 bg-espresso text-cream/90 py-2.5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0">
              {marqueeItems.map((item, i) => (
                <span key={`${dup}-${i}`} className="flex items-center">
                  <span className="px-6 text-xs font-medium uppercase tracking-[0.25em]">
                    {item}
                  </span>
                  <Sparkles className="h-3 w-3 text-saffron" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-6 items-center py-16 lg:py-24">
          {/* Left — copy */}
          <div className="relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-terracotta/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta"
            >
              <Lock className="h-3.5 w-3.5" />
              Contenu verrouillé · Algérie
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-espresso text-balance"
            >
              La loubia qui fait{" "}
              <span className="relative italic text-terracotta">
                pleurer
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9C40 3 160 3 198 9"
                    stroke="#e0a02e"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              de bonheur.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-mocha text-pretty"
            >
              Le ragoût de haricots blancs mijoté par ma grand-mère, dont
              personne n'avait jamais écrit la recette. Trois générations de
              patience, de cumin grillé et de tomate confite — enfin à portée de
              votre marmite.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-9 flex flex-col sm:flex-row gap-3"
            >
              <Link
                href="/paiement"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-terracotta px-7 py-4 text-base font-semibold text-cream shadow-lg shadow-terracotta/25 transition hover:bg-ember hover:shadow-terracotta/40"
              >
                Débloquer la recette — 50 €
                <ArrowRight className="h-4.5 w-4.5 transition group-hover:translate-x-1" />
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-bark/20 bg-cream px-7 py-4 text-base font-semibold text-espresso transition hover:border-bark/40 hover:bg-sand"
              >
                Créer un compte
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-6 flex items-center gap-2 text-sm text-stone"
            >
              <ShieldCheck className="h-4 w-4 text-olive" />
              Accès à vie · Paiement sécurisé · Liste de courses personnelle
            </motion.div>
          </div>

          {/* Right — bowl illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute inset-0 -z-0 mx-auto h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-saffron/20 blur-3xl" />
            <RecipeBowl className="relative mx-auto w-full max-w-md drop-shadow-2xl" />

            {/* Floating price badge */}
            <motion.div
              initial={{ opacity: 0, y: 10, rotate: -8 }}
              animate={{ opacity: 1, y: 0, rotate: -8 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute top-4 right-2 sm:right-8 rounded-2xl bg-cream px-5 py-4 shadow-xl border border-parchment"
            >
              <p className="text-xs uppercase tracking-widest text-stone">Accès</p>
              <p className="font-display text-3xl text-terracotta">50 €</p>
            </motion.div>

            {/* Floating lock stamp */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="absolute bottom-6 left-0 sm:left-6 flex items-center gap-2 rounded-full bg-espresso/90 px-4 py-2 text-xs font-medium text-cream backdrop-blur"
            >
              <Lock className="h-3.5 w-3.5 text-saffron" />
              Recette complète verrouillée
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative bottom curve */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-parchment to-transparent" />
    </section>
  );
}
