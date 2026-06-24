import { z } from "zod";

export const shoppingItemInsertSchema = z.object({
  name: z.string().min(1, "Le nom de l'ingrédient est requis"),
  quantity: z.string().optional(),
  purchased: z.boolean().optional(),
});

export const shoppingItemUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  quantity: z.string().optional(),
  purchased: z.boolean().optional(),
});

export type ShoppingItemInsert = z.infer<typeof shoppingItemInsertSchema>;
export type ShoppingItemUpdate = z.infer<typeof shoppingItemUpdateSchema>;
