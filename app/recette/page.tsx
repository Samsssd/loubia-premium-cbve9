import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { hasUserPaid } from "@/lib/payment";
import { recipe } from "@/lib/recipe";
import RecipeHero from "@/components/recipe/RecipeHero";
import IngredientGroups from "@/components/recipe/IngredientGroups";
import RecipeSteps from "@/components/recipe/RecipeSteps";
import RecipeFinale from "@/components/recipe/RecipeFinale";

export const metadata = {
  title: "La Recette — Loubia Algérienne",
  description:
    "La recette complète et secrète de la loubia algérienne : ingrédients, méthode pas à pas, astuces de grand-mère et suggestions de service.",
};

export default async function RecipePage() {
  const { userId } = await auth();

  // Not signed in → send to the offer page (which guides to sign-up + payment).
  if (!userId) {
    redirect("/paiement");
  }

  // Signed in but not paid → paywall.
  const paid = await hasUserPaid(userId);
  if (!paid) {
    redirect("/paiement");
  }

  return (
    <div className="flex flex-col">
      <RecipeHero recipe={recipe} />

      {/* Story block */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
            L'histoire
          </span>
          <p className="mt-6 font-display text-2xl leading-relaxed text-espresso text-pretty lg:text-3xl">
            {recipe.story}
          </p>
        </div>
      </section>

      <IngredientGroups recipe={recipe} />
      <RecipeSteps recipe={recipe} />
      <RecipeFinale recipe={recipe} />
    </div>
  );
}
