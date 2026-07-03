# Vastralyam Backend — Saree E-commerce API

Node.js + Express + Supabase (PostgreSQL) backend.

## 1. Project structure

```
vastralyam-backend/
├── app.js
├── package.json
├── .env.example
├── database/
│   └── schema.sql          # run this in Supabase SQL editor
├── config/
│   └── supabase.js
├── controllers/
│   ├── auth.controller.js
│   ├── user.controller.js
│   ├── address.controller.js
│   ├── category.controller.js
│   ├── product.controller.js
│   ├── cart.controller.js
│   ├── wishlist.controller.js
│   ├── order.controller.js
│   ├── payment.controller.js
│   └── coupon.controller.js
├── middlewares/
│   ├── auth.middleware.js
│   ├── error.middleware.js
│   ├── validate.middleware.js
│   └── rateLimiter.middleware.js
├── routes/
│   ├── auth.routes.js
│   ├── user.routes.js
│   ├── address.routes.js
│   ├── category.routes.js
│   ├── product.routes.js
│   ├── cart.routes.js
│   ├── wishlist.routes.js
│   ├── order.routes.js
│   ├── payment.routes.js
│   └── coupon.routes.js
└── utils/
    ├── jwt.js
    └── apiResponse.js
```

## 2. Database setup (Supabase)

1. Create a project at https://supabase.com.
2. Open **SQL Editor** → paste the contents of `database/schema.sql` → **Run**.
   This creates: `users, addresses, categories, products, cart, cart_items,
   wishlist, orders, order_items, payments, reviews, coupons` with triggers
   and starter RLS policies.
3. Copy your **Project URL** and **service_role key** from
   Project Settings → API.

## 3. Environment variables

Copy `.env.example` to `.env` and fill in:

```
PORT=5000
NODE_ENV=development
SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
JWT_SECRET=some_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

⚠️ The `service_role` key bypasses RLS — only ever use it server-side (this
backend), never ship it to a frontend/mobile app.

## 4. Install & run

```bash
# from inside vastralyam-backend/
npm install

# development (auto-restart on changes)
npm run dev

# production
npm start
```

Server boots at `http://localhost:5000`. Health check: `GET /api/health`.

## 5. API overview

| Module     | Base route         | Notes |
|------------|---------------------|-------|
| Auth       | `/api/auth`          | register, login, me, change-password |
| Users      | `/api/users`         | profile update, dashboard, admin list/delete |
| Addresses  | `/api/addresses`     | CRUD, per-user |
| Categories | `/api/categories`    | public read, admin write |
| Products   | `/api/products`      | filters (category, price, color, fabric, search), sort, pagination, reviews |
| Cart       | `/api/cart`          | add/update/remove/clear |
| Wishlist   | `/api/wishlist`      | add/remove/list |
| Orders     | `/api/orders`        | checkout, history, cancel, admin status update |
| Payments   | `/api/payments`      | record + confirm (gateway webhook), history |
| Coupons    | `/api/coupons`       | validate (public/auth), admin CRUD |

All protected routes require:
```
Authorization: Bearer <JWT>
```
returned from `/api/auth/register` or `/api/auth/login`.

## 6. Example requests

**Register**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Ananya","email":"ananya@gmail.com","password":"secret123","phone":"9876543210"}'
```

**Get products (filtered)**
```bash
curl "http://localhost:5000/api/products?category=<categoryId>&minPrice=1000&maxPrice=5000&sortBy=price&order=asc"
```

**Add to cart**
```bash
curl -X POST http://localhost:5000/api/cart \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"productId":"<productId>","quantity":1}'
```

**Place order**
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"addressId":"<addressId>","paymentMethod":"COD"}'
```

## 7. Notes / next steps

- Swap the `payments` flow for a real gateway (Razorpay/Stripe) by calling
  their SDK inside `payment.controller.js` and verifying webhook signatures
  in `confirmPayment`.
- Add image upload (e.g. Supabase Storage or Cloudinary) for `products.images`.
- Tighten RLS policies if you ever expose the Supabase anon key client-side.
- Add an `is_admin` bootstrap script or manually set `role = 'admin'` on a
  user row in Supabase to access admin routes.
