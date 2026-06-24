import Link from "next/link";
import { Lock, ArrowRight } from "lucide-react";
import { recipe } from "@/lib/recipe";
import Reveal from "@/components/Reveal";

// Shows the recipe steps, but everything beyond step 2 is blurred behind a
// paywall overlay — creates desire without giving away the secret.
export default function LockedTeaser() {
  const visibleSteps = recipe.steps.slice(0, 2);
  const lockedCount = recipe.steps.length - visibleSteps.length;

  return (
    <section className="bg-sand/50 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
              Un aperçu, rien que pour vous
            </span>
            <h2 className="mt-4 font-display text-4xl lg:text-5xl text-espresso text-balance">
              Les premières étapes sont offertes.
              <br />
              <span className="text-mocha">Le secret, lui, se mérite.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 space-y-5">
          {visibleSteps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.1}>
              <article className="group flex gap-5 rounded-2xl border border-parchment bg-cream p-6 lg:p-8 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-terracotta/10 font-display text-xl font-bold text-terracotta">
                  {step.number}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-xl text-espresso">
                      {step.title}
                    </h3>
                    {step.duration && (
                      <span className="shrink-0 rounded-full bg-olive/10 px-3 py-1 text-xs font-medium text-olive-dark">
                        {step.duration}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-mocha leading-relaxed">
                    {step.description}
                  </p>
                  {step.tip && (
                    <p className="mt-3 flex gap-2 rounded-lg bg-saffron/10 px-4 py-2.5 text-sm text-bark">
                      <span className="font-semibold text-gold">Astuce —</span>
                      {step.tip}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}

          {/* Locked steps */}
          <Reveal delay={0.25}>
            <div className="relative overflow-hidden rounded-2xl border border-parchment bg-cream/60 p-6 lg:p-8">
              {/* Blur overlay */}
              <div className="pointer-events-none select-none blur-[6px] opacity-60 space-y-3">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="h-12 w-12 shrink-0 rounded-xl bg-bark/10" />
                    <div className="flex-1 space-y-2">
                      <div className="h-5 w-1/2 rounded bg-bark/10" />
                      <div className="h-3 w-full rounded bg-bark/10" />
                      <div className="h-3 w-4/5 rounded bg-bark/10" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Paywall overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-cream/70 backdrop-blur-[2px]">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-espresso text-saffron">
                  <Lock className="h-7 w-7" />
                </div>
                <p className="font-display text-2xl text-espresso">
                  {lockedCount} étapes restantes
                </p>
                <p className="max-w-sm text-center text-sm text-mocha">
                  Le mijotage, le mariage des épices, la finition de la
                  coriandre… Tout ce qui fait la différence se trouve ici.
                </p>
                <Link
                  href="/paiement"
                  className="inline-flex items-center gap-2 rounded-xl bg-terracotta px-6 py-3 text-sm font-semibold text-cream shadow-lg shadow-terracotta/25 transition hover:bg-ember"
                >
                  Débloquer pour 50 €
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
