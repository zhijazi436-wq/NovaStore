# Optional: secure shared Hijazi Shop catalog

Supabase is optional. Without it, the storefront lets you add and remove listings in a local browser catalog. Those changes stay on that device and are not securely restricted to an administrator. Configure Supabase only if you need a shared catalog with server-enforced admin access.

## Configure Supabase

1. In your Supabase project, run [`supabase-setup.sql`](./supabase-setup.sql) in the SQL Editor.
3. Create your administrator account in **Authentication → Users**. Disable public sign-ups after creating the account.
4. In the SQL Editor, grant that account admin access using its Auth user ID:

   ```sql
   INSERT INTO public.shop_admins (user_id)
   VALUES ('YOUR_AUTH_USER_UUID');
   ```

5. Copy the Project URL and the **anon/public** key from **Project Settings → API** into [`supabase-config.js`](./supabase-config.js).
   Never put a `service_role` or secret key in this website.
6. Serve the site over localhost or HTTPS and add its URL to **Authentication → URL Configuration → Redirect URLs**. Opening `index.html` directly as a `file://` URL is not supported for Supabase sign-in.

## Use the admin panel

- Sign in with the account you authorized in `shop_admins`.
- On first setup, choose **Publish the current 69 photo listings** and confirm. This explicitly copies the current photo-based drafts into the shared catalog; it does not add prices or stock claims.
- After that, use **Add a product** to publish a listing with its name, category, description, and photo. Use **Remove** to remove a listing. Both actions ask for confirmation.
- Visitors can read the catalog and product photos, but only authorized admins can add or remove products or upload/delete product photos. Product editing, pricing, and stock management are not enabled.
