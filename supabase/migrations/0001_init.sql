-- Loubia premium recipe app — initial schema
-- Tables are prefixed with app_20c23a_ to namespace this app on the shared database.

-- Shopping list items (one user has many)
CREATE TABLE IF NOT EXISTS public.app_20c23a_shopping_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  quantity text,
  purchased boolean DEFAULT false,
  user_id text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Orders (Stripe checkout sessions recorded per user)
CREATE TABLE IF NOT EXISTS public.app_20c23a_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  stripe_session_id text,
  status text DEFAULT 'pending',
  user_id text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Grants
GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_20c23a_shopping_items TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_20c23a_orders TO anon, authenticated;

-- Row Level Security
ALTER TABLE public.app_20c23a_shopping_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_20c23a_orders ENABLE ROW LEVEL SECURITY;

-- Idempotent permissive policies (DROP IF EXISTS then CREATE)
DROP POLICY IF EXISTS app_20c23a_shopping_items_all ON public.app_20c23a_shopping_items;
CREATE POLICY app_20c23a_shopping_items_all ON public.app_20c23a_shopping_items
  FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS app_20c23a_orders_all ON public.app_20c23a_orders;
CREATE POLICY app_20c23a_orders_all ON public.app_20c23a_orders
  FOR ALL USING (true) WITH CHECK (true);
