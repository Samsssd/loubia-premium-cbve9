import Link from "next/link";
import { Sparkles, UtensilsCrossed, ArrowRight } from "lucide-react";
import type { Recipe } from "@/lib/recipe";

export default function RecipeFinale({ recipe }: { recipe: Recipe }) {
  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Tips */}
          <div className="rounded-2xl border border-parchment bg-cream p-8">
            <div className="flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-gold" />
              <h3 className="font-display text-2xl text-espresso">
                Les secrets qui font la différence
              </h3>
            </div>
            <ul className="mt-6 space-y-4">
              {recipe.tips.map((tip, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1 font-display text-sm text-terracotta">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed text-bark text-pretty">
                    {tip}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Serving suggestions */}
          <div className="flex flex-col rounded-2xl bg-espresso p-8 text-cream">
            <div className="flex items-center gap-3">
              <UtensilsCrossed className="h-6 w-6 text-saffron" />
              <h3 className="font-display text-2xl text-cream">
                Comment la servir
              </h3>
            </div>
            <ul className="mt-6 space-y-4 flex-1">
              {recipe.servingSuggestions.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                  <p className="text-sm leading-relaxed text-cream/80 text-pretty">
                    {s}
                  </p>
                </li>
              ))}
            </ul>
            <Link
              href="/liste"
              className="mt-8 group inline-flex items-center justify-between gap-2 rounded-xl border border-saffron/40 px-5 py-4 text-sm font-semibold text-saffron transition hover:bg-saffron hover:text-espresso"
            >
              Préparer ma liste de courses
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
