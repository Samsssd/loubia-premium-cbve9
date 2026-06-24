"use client";

import { create } from "zustand";
import { z } from "zod";
import { supabase } from "@/lib/supabase/client";
import { TABLES, ShoppingItem } from "@/lib/supabase/tables";
import {
  createShoppingItem,
  updateShoppingItem,
  deleteShoppingItem,
} from "@/app/actions/shopping";

// Validate rows read back from the database.
const rowSchema = z.object({
  id: z.string(),
  name: z.string(),
  quantity: z.string().nullable(),
  purchased: z.boolean(),
  user_id: z.string(),
  created_at: z.string(),
});

interface ShoppingState {
  items: ShoppingItem[];
  loading: boolean;
  error: string | null;
  fetchItems: (userId: string) => Promise<void>;
  addItem: (userId: string, name: string, quantity?: string) => Promise<void>;
  addManyItems: (userId: string, entries: { name: string; quantity?: string }[]) => Promise<void>;
  togglePurchased: (item: ShoppingItem) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useShoppingStore = create<ShoppingState>((set, get) => ({
  items: [],
  loading: false,
  error: null,

  fetchItems: async (userId: string) => {
    set({ loading: true, error: null });
    const { data, error } = await supabase
      .from(TABLES.shopping_items)
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: true });

    if (error) {
      set({ loading: false, error: "Impossible de charger votre liste." });
      return;
    }

    const parsed = z.array(rowSchema).safeParse(data ?? []);
    if (!parsed.success) {
      set({ loading: false, error: "Données de liste invalides." });
      return;
    }

    set({ items: parsed.data as ShoppingItem[], loading: false, error: null });
  },

  addItem: async (userId, name, quantity) => {
    set({ error: null });
    // Optimistic: insert a temporary item immediately.
    const tempId = `temp-${Date.now()}`;
    const tempItem: ShoppingItem = {
      id: tempId,
      name,
      quantity: quantity ?? null,
      purchased: false,
      user_id: userId,
      created_at: new Date().toISOString(),
    };
    set((s) => ({ items: [...s.items, tempItem] }));

    const result = await createShoppingItem({ name, quantity });
    if (!result.success) {
      // Rollback.
      set((s) => ({
        items: s.items.filter((i) => i.id !== tempId),
        error: result.error,
      }));
      return;
    }
    // Replace temp with the real persisted row.
    set((s) => ({
      items: s.items.map((i) => (i.id === tempId ? result.data : i)),
    }));
  },

  addManyItems: async (userId, entries) => {
    set({ error: null });
    // Add each sequentially so we get the real rows back. Optimistic temps are added first.
    const temps: ShoppingItem[] = entries.map((e, idx) => ({
      id: `temp-${Date.now()}-${idx}`,
      name: e.name,
      quantity: e.quantity ?? null,
      purchased: false,
      user_id: userId,
      created_at: new Date(Date.now() + idx).toISOString(),
    }));
    set((s) => ({ items: [...s.items, ...temps] }));

    for (let i = 0; i < entries.length; i++) {
      const result = await createShoppingItem({
        name: entries[i].name,
        quantity: entries[i].quantity,
      });
      if (!result.success) {
        set((s) => ({
          items: s.items.filter((it) => it.id !== temps[i].id),
          error: result.error,
        }));
        continue;
      }
      set((s) => ({
        items: s.items.map((it) => (it.id === temps[i].id ? result.data : it)),
      }));
    }
  },

  togglePurchased: async (item) => {
    const newValue = !item.purchased;
    // Optimistic flip.
    set((s) => ({
      items: s.items.map((i) => (i.id === item.id ? { ...i, purchased: newValue } : i)),
    }));

    const result = await updateShoppingItem(item.id, { purchased: newValue });
    if (!result.success) {
      // Revert.
      set((s) => ({
        items: s.items.map((i) => (i.id === item.id ? { ...i, purchased: item.purchased } : i)),
        error: result.error,
      }));
    }
  },

  removeItem: async (id) => {
    const removed = get().items.find((i) => i.id === id);
    // Optimistic remove.
    set((s) => ({ items: s.items.filter((i) => i.id !== id) }));

    const result = await deleteShoppingItem(id);
    if (!result.success) {
      // Re-add at original position.
      if (removed) {
        set((s) => {
          const items = [...s.items];
          const idx = items.findIndex((i) => i.created_at > removed.created_at);
          if (idx === -1) items.push(removed);
          else items.splice(idx, 0, removed);
          return { items, error: result.error };
        });
      }
    }
  },

  clearError: () => set({ error: null }),
}));
