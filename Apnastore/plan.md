## E-commerce Web App — Plan

A full-stack storefront for digital/physical goods built on Lovable Cloud (database, auth, storage) with Stripe for checkout. Modern, minimal aesthetic with bold product photography.

### Scope (v1)
- **Storefront**: home, product listing with filters/search, product detail, cart, checkout
- **Auth**: email/password + Google sign-in; order history per user
- **Admin**: protected dashboard to create/edit products, upload images, view orders
- **Payments**: Stripe checkout (seamless, Lovable-managed)

### Pages / Routes
```
/                    Landing — hero, featured products, categories
/shop                All products grid with filters (category, price)
/product/$slug       Product detail with image gallery + add to cart
/cart                Cart drawer/page
/checkout/success    Post-payment confirmation
/auth                Sign in / sign up (email + Google)
/account             Profile + order history
/admin               Admin dashboard (role-gated)
/admin/products      CRUD products + image upload
/admin/orders        View all orders
```

### Data Model (Lovable Cloud)
- `profiles` — user profile (id → auth.users)
- `user_roles` — separate table with `app_role` enum (admin, customer); checked via `has_role()` security-definer function
- `categories` — id, name, slug
- `products` — id, slug, name, description, price_cents, image_urls[], category_id, stock, active
- `orders` — id, user_id, total_cents, status, stripe_session_id, created_at
- `order_items` — id, order_id, product_id, quantity, unit_price_cents
- Storage bucket `product-images` for uploads
- RLS: public read on products/categories; users read own orders; admins write everything

### Backend
- TanStack Start server functions for cart validation, checkout session creation, order lookup
- Public route `/api/public/stripe-webhook` to mark orders paid (HMAC-verified)
- Stripe enabled via `enable_stripe_payments` after Lovable Cloud is on

### Design
Defaulting to a clean, editorial aesthetic: warm neutral palette, generous whitespace, large product imagery, serif display headings paired with a clean sans for UI. Subtle motion on hover. Fully responsive, mobile-first.

### Build Order
1. Enable Lovable Cloud + create schema, RLS, roles, storage bucket
2. Shell, navigation, design tokens
3. Auth (sign in/up, Google, account page)
4. Product browsing (shop, detail, search/filter)
5. Cart (local state + persisted)
6. Enable Stripe payments + checkout + webhook + success page
7. Admin dashboard (products CRUD, orders view)
8. Polish: loading states, empty states, SEO metadata per route

### Out of Scope (v1)
Reviews, wishlists, discount codes, multi-currency, shipping rate calc, refunds UI — easy to add later.
