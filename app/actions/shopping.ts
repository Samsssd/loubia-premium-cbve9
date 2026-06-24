"use server";

import { auth } from "@clerk/nextjs/server";
import { createServerClient } from "@/lib/supabase/server";
import { TABLES, ShoppingItem } from "@/lib/supabase/tables";
import {
  shoppingItemInsertSchema,
  shoppingItemUpdateSchema,
} from "@/lib/schemas/shoppingItem";

export type ActionSuccess<T> = { success: true; data: T };
export type ActionFailure = { success: false; error: string };
export type ActionResult<T> = ActionSuccess<T> | ActionFailure;

// CREATE — stamp user_id from the authenticated Clerk session.
export async function createShoppingItem(input: {
  name: string;
  quantity?: string;
}): Promise<ActionResult<ShoppingItem>> {
  const { userId } = await auth();
  if (!userId) return { success: false, error: "Vous devez être connecté." };

  const parsed = shoppingItemInsertSchema.safeParse({
    name: input.name,
    quantity: input.quantity,
    purchased: false,
  });
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const supabase = createServerClient();
  const { data, error } = await supabase
    .from(TABLES.shopping_items)
    .insert({ ...parsed.data, user_id: userId })
    .select()
    .single();

  if (error || !data) return { success: false, error: error?.message ?? "Erreur d'insertion" };
  return { success: true, data: data as ShoppingItem };
}

// UPDATE — verify ownership (user_id matches) before mutating.
export async function updateShoppingItem(
  id: string,
  patch: { name?: string; quantity?: string; purchased?: boolean }
): Promise<ActionResult<ShoppingItem>> {
  const { userId } = await auth();
  if (!userId) return { success: false, error: "Vous devez être connecté." };

  const parsed = shoppingItemUpdateSchema.safeParse(patch);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const supabase = createServerClient();

  // Ownership check: fetch the row and confirm it belongs to this user.
  const { data: existing, error: fetchErr } = await supabase
    .from(TABLES.shopping_items)
    .select("user_id")
    .eq("id", id)
    .single();

  if (fetchErr || !existing) {
    return { success: false, error: "Élément introuvable." };
  }
  if (existing.user_id !== userId) {
    return { success: false, error: "Action non autorisée." };
  }

  const { data, error } = await supabase
    .from(TABLES.shopping_items)
    .update(parsed.data)
    .eq("id", id)
    .select()
    .single();

  if (error || !data) return { success: false, error: error?.message ?? "Erreur de mise à jour" };
  return { success: true, data: data as ShoppingItem };
}

// DELETE — verify ownership by user_id before deleting.
export async function deleteShoppingItem(id: string): Promise<ActionResult<null>> {
  const { userId } = await auth();
  if (!userId) return { success: false, error: "Vous devez être connecté." };

  const supabase = createServerClient();

  const { data: existing, error: fetchErr } = await supabase
    .from(TABLES.shopping_items)
    .select("user_id")
    .eq("id", id)
    .single();

  if (fetchErr || !existing) {
    return { success: false, error: "Élément introuvable." };
  }
  if (existing.user_id !== userId) {
    return { success: false, error: "Action non autorisée." };
  }

  const { error } = await supabase.from(TABLES.shopping_items).delete().eq("id", id);
  if (error) return { success: false, error: error.message };
  return { success: true, data: null };
}
