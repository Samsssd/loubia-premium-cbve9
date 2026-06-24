"use client";

import { useEffect, useState, useMemo } from "react";
import { useUser } from "@clerk/nextjs";
import { useShoppingStore } from "@/lib/stores/useShoppingStore";
import { recipe, allIngredients } from "@/lib/recipe";
import {
  Plus,
  Trash2,
  Check,
  ShoppingBasket,
  Circle,
  ListChecks,
  RotateCcw,
  AlertCircle,
  X,
} from "lucide-react";

export default function ShoppingListClient() {
  const { user, isLoaded } = useUser();
  const { items, loading, error, fetchItems, addItem, togglePurchased, removeItem, clearError } =
    useShoppingStore();

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [adding, setAdding] = useState(false);
  const [bulkAdding, setBulkAdding] = useState(false);
  const [bulkDone, setBulkDone] = useState(false);

  // Fetch this user's list once the session is ready.
  useEffect(() => {
    if (isLoaded && user) {
      fetchItems(user.id);
    }
  }, [isLoaded, user, fetchItems]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !name.trim()) return;
    setAdding(true);
    await addItem(user.id, name.trim(), quantity.trim() || undefined);
    setName("");
    setQuantity("");
    setAdding(false);
  };

  // Add every recipe ingredient that isn't already on the list.
  const handleAddRecipe = async () => {
    if (!user || bulkAdding || bulkDone) return;
    const existing = new Set(items.map((i) => i.name.toLowerCase()));
    const missing = allIngredients.filter(
      (i) => !existing.has(i.name.toLowerCase())
    );
    if (missing.length === 0) {
      setBulkDone(true);
      return;
    }
    setBulkAdding(true);
    for (const ing of missing) {
      await addItem(user.id, ing.name, ing.quantity);
    }
    setBulkAdding(false);
    setBulkDone(true);
  };

  const purchasedCount = useMemo(
    () => items.filter((i) => i.purchased).length,
    [items]
  );
  const remaining = items.length - purchasedCount;
  const progress = items.length > 0 ? Math.round((purchasedCount / items.length) * 100) : 0;

  // Separate purchased / remaining for a tidier two-group layout.
  const remainingItems = items.filter((i) => !i.purchased);
  const doneItems = items.filter((i) => i.purchased);

  // Loading skeleton
  if (!isLoaded || loading) {
    return <ListSkeleton />;
  }

  return (
    <div className="bg-paper min-h-[70vh]">
      <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
            Votre cuisine
          </span>
          <h1 className="font-display text-4xl text-espresso lg:text-5xl">
            Liste de courses
          </h1>
          <p className="mt-2 text-mocha">
            Tout ce qu'il vous faut pour la loubia — enregistré sur votre compte,
            accessible à tout moment.
          </p>
        </div>

        {/* Error toast */}
        {error && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-terracotta/30 bg-terracotta/10 p-4 text-sm text-ember">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <p className="flex-1">{error}</p>
            <button onClick={clearError} aria-label="Fermer">
              <X className="h-4 w-4 text-ember/70 hover:text-ember" />
            </button>
          </div>
        )}

        {/* Add form */}
        <form
          onSubmit={handleAdd}
          className="mt-8 flex flex-col gap-3 rounded-2xl border border-parchment bg-cream p-4 shadow-sm sm:flex-row sm:items-end"
        >
          <div className="flex-1">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone">
              Ingrédient
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex. Haricots blancs"
              className="w-full rounded-xl border border-parchment bg-cream px-4 py-2.5 text-espresso outline-none transition focus:border-terracotta"
            />
          </div>
          <div className="sm:w-40">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone">
              Quantité
            </label>
            <input
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="500 g"
              className="w-full rounded-xl border border-parchment bg-cream px-4 py-2.5 text-espresso outline-none transition focus:border-terracotta"
            />
          </div>
          <button
            type="submit"
            disabled={adding || !name.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 font-semibold text-cream transition hover:bg-ember disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Plus className="h-4 w-4" />
            {adding ? "…" : "Ajouter"}
          </button>
        </form>

        {/* Bulk add recipe ingredients */}
        {items.length === 0 && (
          <div className="mt-6 rounded-2xl border border-dashed border-saffron/50 bg-saffron/5 p-6 text-center">
            <ShoppingBasket className="mx-auto h-8 w-8 text-gold" />
            <p className="mt-3 font-display text-lg text-espresso">
              Votre liste est vide
            </p>
            <p className="mt-1 text-sm text-mocha">
              Ajoutez vos ingrédients un par un, ou ajoutez d'un coup toute la
              liste de la recette de loubia.
            </p>
            <button
              onClick={handleAddRecipe}
              disabled={bulkAdding || bulkDone}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-espresso px-5 py-3 text-sm font-semibold text-saffron transition hover:bg-bark disabled:opacity-60"
            >
              {bulkDone ? (
                <>
                  <Check className="h-4 w-4" /> Ajouté
                </>
              ) : bulkAdding ? (
                <>
                  <RotateCcw className="h-4 w-4 animate-spin" /> Ajout en cours…
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" /> Ajouter les {allIngredients.length}{" "}
                  ingrédients de la recette
                </>
              )}
            </button>
          </div>
        )}

        {/* Populated list */}
        {items.length > 0 && (
          <>
            {/* Progress bar */}
            <div className="mt-10 rounded-2xl border border-parchment bg-cream p-5 shadow-sm">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 font-semibold text-espresso">
                  <ListChecks className="h-4 w-4 text-olive" />
                  {purchasedCount} / {items.length} en panier
                </span>
                <span className="font-display text-mocha">{progress}%</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-olive to-olive-dark transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Quick bulk-add if some are missing */}
            {remaining > 0 && !bulkDone && (
              <button
                onClick={handleAddRecipe}
                disabled={bulkAdding}
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-terracotta hover:text-ember disabled:opacity-60"
              >
                <Plus className="h-4 w-4" />
                {bulkAdding
                  ? "Ajout en cours…"
                  : "Ajouter les ingrédients manquants de la recette"}
              </button>
            )}

            {/* Remaining items */}
            {remainingItems.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-3 font-display text-sm uppercase tracking-wider text-stone">
                  À acheter · {remainingItems.length}
                </h2>
                <ul className="space-y-2">
                  {remainingItems.map((item) => (
                    <ItemRow
                      key={item.id}
                      id={item.id}
                      name={item.name}
                      quantity={item.quantity}
                      purchased={item.purchased}
                      onToggle={() => togglePurchased(item)}
                      onRemove={() => removeItem(item.id)}
                    />
                  ))}
                </ul>
              </div>
            )}

            {/* Done items */}
            {doneItems.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-3 font-display text-sm uppercase tracking-wider text-stone">
                  En panier · {doneItems.length}
                </h2>
                <ul className="space-y-2 opacity-70">
                  {doneItems.map((item) => (
                    <ItemRow
                      key={item.id}
                      id={item.id}
                      name={item.name}
                      quantity={item.quantity}
                      purchased={item.purchased}
                      onToggle={() => togglePurchased(item)}
                      onRemove={() => removeItem(item.id)}
                    />
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ItemRow({
  name,
  quantity,
  purchased,
  onToggle,
  onRemove,
}: {
  id: string;
  name: string;
  quantity: string | null;
  purchased: boolean;
  onToggle: () => void;
  onRemove: () => void;
}) {
  return (
    <li className="group flex items-center gap-3 rounded-xl border border-parchment bg-cream px-4 py-3 shadow-sm transition hover:shadow-md">
      <button
        onClick={onToggle}
        aria-label={purchased ? "Marquer comme à acheter" : "Marquer comme acheté"}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
          purchased
            ? "border-olive bg-olive text-cream"
            : "border-stone text-transparent hover:border-terracotta"
        }`}
      >
        {purchased ? <Check className="h-3.5 w-3.5" /> : <Circle className="h-2 w-2" />}
      </button>
      <div className="flex flex-1 items-baseline gap-2 min-w-0">
        <span
          className={`truncate font-medium ${
            purchased ? "text-stone line-through" : "text-espresso"
          }`}
        >
          {name}
        </span>
        {quantity && (
          <span
            className={`shrink-0 text-sm ${
              purchased ? "text-stone/70" : "text-mocha"
            }`}
          >
            {quantity}
          </span>
        )}
      </div>
      <button
        onClick={onRemove}
        aria-label={`Supprimer ${name}`}
        className="shrink-0 rounded-lg p-1.5 text-stone opacity-0 transition hover:bg-terracotta/10 hover:text-terracotta group-hover:opacity-100"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </li>
  );
}

function ListSkeleton() {
  return (
    <div className="bg-paper min-h-[70vh]">
      <div className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
        <div className="h-4 w-32 animate-pulse rounded bg-parchment" />
        <div className="mt-4 h-12 w-72 animate-pulse rounded bg-parchment" />
        <div className="mt-8 h-20 animate-pulse rounded-2xl bg-parchment/60" />
        <div className="mt-8 space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-14 animate-pulse rounded-xl bg-parchment/60"
              style={{ animationDelay: `${i * 80}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
