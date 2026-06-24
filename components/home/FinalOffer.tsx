import Link from "next/link";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";

const included = [
  "La recette complète en 8 étapes détaillées",
  "Les 5 groupes d'ingrédients avec quantités exactes",
  "6 astuces de grand-mère jamais révélées",
  "Votre liste de courses personnelle et sauvegardée",
  "Suggestions d'accompagnement à l'algérienne",
  "Accès à vie, sur tous vos appareils",
];

export default function FinalOffer() {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-parchment bg-cream shadow-2xl shadow-espresso/5">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              {/* Left — offer */}
              <div className="p-8 lg:p-12">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
                  Offre de lancement
                </span>
                <h2 className="mt-4 font-display text-4xl lg:text-5xl text-espresso text-balance">
                  Tout le secret.
                  <br />
                  Un seul paiement.
                </h2>
                <p className="mt-5 text-mocha leading-relaxed">
                  Pas d'abonnement, pas de frais cachés. Vous réglez une fois,
                  et la recette est à vous pour toujours — comme si ma
                  grand-mère vous l'avait transmise elle-même.
                </p>

                <div className="mt-8 flex items-end gap-3">
                  <span className="font-display text-6xl text-terracotta">50 €</span>
                  <span className="mb-2 text-mocha">/ paiement unique</span>
                </div>

                <Link
                  href="/paiement"
                  className="mt-8 group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-terracotta px-8 py-4 text-base font-semibold text-cream shadow-lg shadow-terracotta/25 transition hover:bg-ember hover:shadow-terracotta/40"
                >
                  Débloquer la recette maintenant
                  <ArrowRight className="h-4.5 w-4.5 transition group-hover:translate-x-1" />
                </Link>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-stone">
                  <ShieldCheck className="h-3.5 w-3.5 text-olive" />
                  Paiement sécurisé via Stripe
                </p>
              </div>

              {/* Right — included list */}
              <div className="bg-espresso p-8 lg:p-12 text-cream">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron">
                  Ce qui est inclus
                </p>
                <ul className="mt-6 space-y-4">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-saffron/20">
                        <Check className="h-3 w-3 text-saffron" />
                      </span>
                      <span className="text-cream/90 text-sm leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
