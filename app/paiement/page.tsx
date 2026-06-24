"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { createCheckoutSession } from "@/app/actions/checkout";
import { checkPaidStatus } from "@/app/actions/account";
import {
  Lock,
  Check,
  ChefHat,
  ListChecks,
  Sparkles,
  ShieldCheck,
  Loader2,
  ArrowRight,
  BookOpen,
} from "lucide-react";

export default function PaiementPage() {
  const { user, isLoaded } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paid, setPaid] = useState(false);
  const [checked, setChecked] = useState(false);

  // If the user is already paid, surface that gracefully.
  useEffect(() => {
    let active = true;
    (async () => {
      const res = await checkPaidStatus();
      if (active) {
        setPaid(res.paid);
        setChecked(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleCheckout = async () => {
    if (!user) {
      setError("Veuillez vous connecter pour payer.");
      return;
    }
    setLoading(true);
    setError(null);
    const res = await createCheckoutSession();
    if (res.url) {
      window.location.href = res.url;
    } else {
      setError(res.error ?? "Impossible de lancer le paiement. Réessayez.");
      setLoading(false);
    }
  };

  const includes = [
    {
      icon: BookOpen,
      title: "La recette complète",
      desc: "8 étapes détaillées, 18 ingrédients, astuces de grand-mère et suggestions de service.",
    },
    {
      icon: ListChecks,
      title: "Liste de courses personnelle",
      desc: "Ajoutez, cochez et gérez vos ingrédients — enregistrés sur votre compte à vie.",
    },
    {
      icon: Sparkles,
      title: "Les secrets de famille",
      desc: "Les gestes qui font la différence, jamais écrits avant aujourd'hui.",
    },
  ];

  return (
    <div className="bg-paper">
      {/* Top marquee strip */}
      <div className="overflow-hidden border-b border-parchment bg-espresso py-2 text-cream">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 2 }).map((_, i) => (
            <span
              key={i}
              className="flex items-center gap-8 px-4 text-xs uppercase tracking-[0.3em] text-cream/60"
            >
              <span>Recette secrète</span>
              <span>•</span>
              <span>Accès à vie</span>
              <span>•</span>
              <span>Paiement sécurisé</span>
              <span>•</span>
              <span>50 €</span>
              <span>•</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: the offer */}
          <div className="flex flex-col">
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-terracotta/30 bg-terracotta/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-terracotta">
              <Lock className="h-3.5 w-3.5" /> Contenu premium
            </span>

            <h1 className="mt-6 font-display text-5xl leading-[1.05] text-espresso lg:text-6xl text-balance">
              Déverrouillez la
              <span className="text-terracotta"> loubia</span> de grand-mère
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-mocha text-pretty">
              Une recette transmise de génération en génération, enfin mise par
              écrit. Payez une fois, gardez-la à vie — avec votre liste de
              courses personnelle.
            </p>

            {/* Price block */}
            <div className="mt-8 flex items-end gap-3">
              <span className="font-display text-6xl text-espresso">50 €</span>
              <span className="mb-2 text-sm font-medium text-stone line-through">
                0 €
              </span>
              <span className="mb-2 text-sm text-mocha">/ accès à vie</span>
            </div>
            <p className="mt-1 text-sm text-stone">
              Un seul paiement. Aucun abonnement.
            </p>

            {/* CTA */}
            <div className="mt-8">
              {checked && paid ? (
                <Link
                  href="/recette"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-olive px-6 py-4 text-base font-semibold text-cream transition hover:bg-olive-dark sm:w-auto"
                >
                  <Check className="h-5 w-5" /> Vous avez accès — Voir la recette
                </Link>
              ) : (
                <button
                  onClick={handleCheckout}
                  disabled={loading || !isLoaded}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-6 py-4 text-base font-semibold text-cream shadow-lg shadow-terracotta/20 transition hover:bg-ember disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" /> Redirection
                      vers Stripe…
                    </>
                  ) : !isLoaded ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" /> Chargement…
                    </>
                  ) : (
                    <>
                      Payer 50 € et déverrouiller
                      <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              )}
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-terracotta/30 bg-terracotta/10 p-4 text-sm text-ember">
                {error}
              </div>
            )}

            {/* Trust line */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-olive" /> Paiement
                sécurisé Stripe
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-olive" /> Accès immédiat
              </span>
            </div>

            {!user && isLoaded && (
              <p className="mt-6 text-sm text-mocha">
                Pas encore de compte ?{" "}
                <Link
                  href="/sign-up"
                  className="font-semibold text-terracotta hover:text-ember"
                >
                  Créez-le en 30 secondes
                </Link>{" "}
                — c'est nécessaire pour enregistrer votre liste de courses.
              </p>
            )}
          </div>

          {/* Right: what's included */}
          <div className="rounded-3xl border border-parchment bg-cream p-8 shadow-xl shadow-espresso/5 lg:p-10">
            <div className="flex items-center gap-3 border-b border-parchment pb-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-espresso text-saffron">
                <ChefHat className="h-6 w-6" />
              </span>
              <h2 className="font-display text-2xl text-espresso">
                Ce que vous obtenez
              </h2>
            </div>

            <ul className="mt-6 space-y-6">
              {includes.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand text-terracotta">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-espresso">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-mocha text-pretty">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl bg-espresso p-6 text-cream">
              <p className="font-display text-lg italic text-cream/90">
                « La loubia, c'est comme les vieux amis — plus tu la laisses
                mijoter, meilleure elle devient. »
              </p>
              <p className="mt-3 text-xs uppercase tracking-wider text-saffron/80">
                — Grand-mère, Algérois
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
