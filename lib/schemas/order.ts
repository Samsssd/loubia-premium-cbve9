import { z } from "zod";

export const orderInsertSchema = z.object({
  stripe_session_id: z.string().optional(),
  status: z.string().optional().default("pending"),
});

export type OrderInsert = z.infer<typeof orderInsertSchema>;
