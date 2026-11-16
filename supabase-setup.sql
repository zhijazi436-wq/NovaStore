CREATE TABLE IF NOT EXISTS public.shop_admins (
  user_id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public.shop_products (
  id text PRIMARY KEY CHECK (id ~ '^([0-9]+|[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$'),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  category text NOT NULL CHECK (category IN ('toys', 'stationery', 'accessories', 'party', 'sweets', 'everyday', 'more')),
  description text NOT NULL CHECK (char_length(description) BETWEEN 1 AND 500),
  image_url text,
  image_path text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (image_url IS NOT NULL OR image_path IS NOT NULL)
);

CREATE TABLE IF NOT EXISTS public.shop_catalog_state (
  id boolean PRIMARY KEY DEFAULT true CHECK (id),
  initialized boolean NOT NULL DEFAULT false
);

INSERT INTO public.shop_catalog_state (id, initialized)
VALUES (true, false)
ON CONFLICT (id) DO NOTHING;

CREATE OR REPLACE FUNCTION public.is_hijazi_shop_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.shop_admins
    WHERE user_id = auth.uid()
  );
$$;

REVOKE ALL ON FUNCTION public.is_hijazi_shop_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_hijazi_shop_admin() TO anon, authenticated;

ALTER TABLE public.shop_admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shop_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shop_catalog_state ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can read their own admin record" ON public.shop_admins;
CREATE POLICY "Admins can read their own admin record"
  ON public.shop_admins FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Catalog is readable by everyone" ON public.shop_products;
CREATE POLICY "Catalog is readable by everyone"
  ON public.shop_products FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins can add products" ON public.shop_products;
CREATE POLICY "Admins can add products"
  ON public.shop_products FOR INSERT TO authenticated
  WITH CHECK (public.is_hijazi_shop_admin());

DROP POLICY IF EXISTS "Admins can remove products" ON public.shop_products;
CREATE POLICY "Admins can remove products"
  ON public.shop_products FOR DELETE TO authenticated
  USING (public.is_hijazi_shop_admin());

DROP POLICY IF EXISTS "Catalog state is readable by everyone" ON public.shop_catalog_state;
CREATE POLICY "Catalog state is readable by everyone"
  ON public.shop_catalog_state FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins can initialize the catalog" ON public.shop_catalog_state;
CREATE POLICY "Admins can initialize the catalog"
  ON public.shop_catalog_state FOR UPDATE TO authenticated
  USING (public.is_hijazi_shop_admin())
  WITH CHECK (public.is_hijazi_shop_admin());

GRANT SELECT ON public.shop_products, public.shop_catalog_state TO anon, authenticated;
GRANT INSERT, DELETE ON public.shop_products TO authenticated;
GRANT UPDATE ON public.shop_catalog_state TO authenticated;
GRANT SELECT ON public.shop_admins TO authenticated;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'hijazi-products',
  'hijazi-products',
  true,
  10485760,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE
SET public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Product photos are publicly viewable" ON storage.objects;
CREATE POLICY "Product photos are publicly viewable"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'hijazi-products');

DROP POLICY IF EXISTS "Admins can upload product photos" ON storage.objects;
CREATE POLICY "Admins can upload product photos"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'hijazi-products' AND public.is_hijazi_shop_admin());

DROP POLICY IF EXISTS "Admins can remove product photos" ON storage.objects;
CREATE POLICY "Admins can remove product photos"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'hijazi-products' AND public.is_hijazi_shop_admin());
