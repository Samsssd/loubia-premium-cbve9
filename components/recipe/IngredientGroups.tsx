"use client";

import { useState } from "react";
import { Plus, Check, ShoppingBasket } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import type { Recipe } from "@/lib/recipe";
import { useShoppingStore } from "@/lib/stores/useShoppingStore";
import { allIngredients } from "@/lib/recipe";

export default function IngredientGroups({ recipe }: { recipe: Recipe }) {
  const { user } = useUser();
  const addItem = useShoppingStore((s) => s.addItem);
  const [added, setAdded] = useState<Record<string, boolean>>({});
  const [addingAll, setAddingAll] = useState(false);
  const [allAdded, setAllAdded] = useState(false);

  const handleAdd = async (name: string, quantity: string) => {
    if (!user) return;
    setAdded((p) => ({ ...p, [name]: true }));
    await addItem(user.id, name, quantity);
  };

  const handleAddAll = async () => {
    if (!user || addingAll || allAdded) return;
    setAddingAll(true);
    // Add every recipe ingredient sequentially.
    for (const ing of allIngredients) {
      await addItem(user.id, ing.name, ing.quantity);
      setAdded((p) => ({ ...p, [ing.name]: true }));
    }
    setAddingAll(false);
    setAllAdded(true);
  };

  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
              Le marché
            </span>
            <h2 className="mt-3 font-display text-4xl text-espresso lg:text-5xl">
              Les ingrédients
            </h2>
          </div>
          <button
            onClick={handleAddAll}
            disabled={addingAll || allAdded}
            className="group inline-flex items-center justify-center gap-2 rounded-xl border border-terracotta/30 bg-cream px-5 py-3 text-sm font-semibold text-terracotta transition hover:bg-terracotta hover:text-cream disabled:cursor-not-allowed disabled:opacity-60"
          >
            {allAdded ? (
              <>
                <Check className="h-4 w-4" /> Tout ajouté
              </>
            ) : addingAll ? (
              <>
                <ShoppingBasket className="h-4 w-4 animate-pulse" /> Ajout en cours…
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 transition group-hover:rotate-90" /> Tout
                ajouter à ma liste
              </>
            )}
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {recipe.ingredientGroups.map((group, gi) => (
            <div
              key={group.category}
              className="rounded-2xl border border-parchment bg-cream p-6 shadow-sm"
            >
              <div className="flex items-center gap-3 border-b border-parchment pb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sand text-2xl">
                  {group.emoji}
                </span>
                <h3 className="font-display text-xl text-espresso">
                  {group.category}
                </h3>
              </div>
              <ul className="mt-4 divide-y divide-parchment/60">
                {group.items.map((item) => {
                  const isAdded = !!added[item.name];
                  return (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-espresso">{item.name}</p>
                        {item.note && (
                          <p className="text-xs text-stone">{item.note}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="shrink-0 text-sm font-semibold text-mocha">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleAdd(item.name, item.quantity)}
                          disabled={isAdded}
                          aria-label={`Ajouter ${item.name} à la liste`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-terracotta/30 text-terracotta transition hover:bg-terracotta hover:text-cream disabled:border-olive disabled:bg-olive/10 disabled:text-olive"
                        >
                          {isAdded ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {/* subtle index marker */}
              <span className="mt-4 block text-right font-display text-xs text-stone">
                0{gi + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
