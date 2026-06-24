import { Quote } from "lucide-react";
import { recipe } from "@/lib/recipe";
import Reveal from "@/components/Reveal";

// The grandmother's story — a narrative, editorial break in the page.
export default function StorySection() {
  return (
    <section className="relative overflow-hidden bg-espresso py-24 lg:py-32 text-cream">
      {/* Warm glow accents */}
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-terracotta/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-saffron/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6 lg:px-10">
        <Reveal>
          <Quote className="h-12 w-12 text-saffron/60" />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-8 font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.4] text-cream/95 text-balance">
            « La loubia, c'est comme les vieux amis — plus tu la laisses
            mijoter, meilleure elle devient. »
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-10 max-w-2xl text-base sm:text-lg leading-relaxed text-cream/70 text-pretty">
            {recipe.story}
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-6 border-t border-cream/10 pt-8">
            {[
              { label: "Temps total", value: recipe.totalTime },
              { label: "Pour", value: recipe.servings },
              { label: "Niveau", value: recipe.difficulty },
              { label: "Origine", value: "Algérois" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-xs uppercase tracking-widest text-cream/40">
                  {stat.label}
                </p>
                <p className="mt-1 font-display text-xl text-saffron">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
