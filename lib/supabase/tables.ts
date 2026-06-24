// Central registry of prefixed table names for this app.
// Every reference to a table must go through TABLES — never type a raw table name.
export const TABLES = {
  shopping_items: "app_20c23a_shopping_items",
  orders: "app_20c23a_orders",
} as const;

export type ShoppingItem = {
  id: string;
  name: string;
  quantity: string | null;
  purchased: boolean;
  user_id: string;
  created_at: string;
};

export type Order = {
  id: string;
  stripe_session_id: string | null;
  status: string;
  user_id: string;
  created_at: string;
};
