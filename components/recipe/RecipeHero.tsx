import { Clock, Flame, Users, Gauge } from "lucide-react";
import type { Recipe } from "@/lib/recipe";

export default function RecipeHero({ recipe }: { recipe: Recipe }) {
  const stats = [
    { icon: Clock, label: "Préparation", value: recipe.prepTime },
    { icon: Flame, label: "Cuisson", value: recipe.cookTime },
    { icon: Users, label: "Portions", value: recipe.servings },
    { icon: Gauge, label: "Difficulté", value: recipe.difficulty },
  ];

  return (
    <section className="relative overflow-hidden bg-espresso text-cream">
      {/* Warm radial glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-terracotta/25 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-saffron/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-20 lg:py-28">
        <div className="flex items-center gap-2 text-saffron">
          <span className="h-px w-10 bg-saffron/60" />
          <span className="text-xs font-semibold uppercase tracking-[0.3em]">
            {recipe.region}
          </span>
        </div>

        <h1 className="mt-6 font-display text-5xl leading-[1.05] text-cream sm:text-6xl lg:text-7xl text-balance">
          {recipe.title}
        </h1>
        <p className="mt-6 max-w-2xl font-display text-xl italic text-cream/70 text-pretty">
          {recipe.subtitle}
        </p>

        {/* Stats strip */}
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-cream/10 bg-cream/10 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col gap-2 bg-espresso/60 p-5 backdrop-blur-sm"
            >
              <s.icon className="h-5 w-5 text-saffron" strokeWidth={1.5} />
              <span className="text-xs uppercase tracking-wider text-cream/50">
                {s.label}
              </span>
              <span className="font-display text-lg text-cream">{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
