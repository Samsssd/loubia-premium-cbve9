import { Lightbulb, Timer } from "lucide-react";
import type { Recipe } from "@/lib/recipe";

export default function RecipeSteps({ recipe }: { recipe: Recipe }) {
  return (
    <section className="bg-sand/50 py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
          La méthode
        </span>
        <h2 className="mt-3 font-display text-4xl text-espresso lg:text-5xl">
          Huit gestes, une tradition
        </h2>
        <p className="mt-4 text-mocha">
          Suivez le rythme. Chaque étape a sa raison d'être — c'est l'attention
          aux détails qui transforme un ragoût en loubia.
        </p>

        <ol className="mt-12 space-y-6">
          {recipe.steps.map((step) => (
            <li
              key={step.number}
              className="relative rounded-2xl border border-parchment bg-cream p-6 shadow-sm lg:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row">
                {/* Number badge */}
                <div className="flex shrink-0 items-start gap-4 sm:flex-col sm:items-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-espresso font-display text-xl text-saffron">
                    {step.number}
                  </span>
                  {step.duration && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs font-medium text-mocha">
                      <Timer className="h-3 w-3" /> {step.duration}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-display text-2xl text-espresso">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-bark text-pretty">
                    {step.description}
                  </p>

                  {step.tip && (
                    <div className="mt-5 flex gap-3 rounded-xl border border-saffron/30 bg-saffron/10 p-4">
                      <Lightbulb className="h-5 w-5 shrink-0 text-gold" />
                      <p className="text-sm text-bark">
                        <span className="font-semibold text-ember">
                          Astuce de grand-mère —{" "}
                        </span>
                        {step.tip}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
