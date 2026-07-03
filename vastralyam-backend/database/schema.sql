-- =========================================================
-- VASTRALYAM E-COMMERCE DATABASE SCHEMA (Supabase / PostgreSQL)
-- =========================================================
-- Run this in Supabase SQL Editor (or `psql` connected to your DB).
-- Uses UUID primary keys + pgcrypto for gen_random_uuid().
-- =========================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------
-- 1. USERS
-- ---------------------------------------------------------
create table if not exists users (
  id            uuid primary key default gen_random_uuid(),
  name          varchar(150) not null,
  email         varchar(180) not null unique,
  password_hash text not null,
  phone         varchar(20) unique,
  role          varchar(20) not null default 'customer', -- customer | admin
  is_verified   boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ---------------------------------------------------------
-- 2. ADDRESSES
-- ---------------------------------------------------------
create table if not exists addresses (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references users(id) on delete cascade,
  full_name     varchar(150) not null,
  phone         varchar(20) not null,
  address_line1 varchar(255) not null,
  address_line2 varchar(255),
  landmark      varchar(150),
  city          varchar(100) not null,
  state         varchar(100) not null,
  pincode       varchar(10) not null,
  is_default    boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ---------------------------------------------------------
-- 3. CATEGORIES
-- ---------------------------------------------------------
create table if not exists categories (
  id          uuid primary key default gen_random_uuid(),
  name        varchar(100) not null,
  slug        varchar(120) not null unique,
  image       text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------
-- 4. PRODUCTS
-- ---------------------------------------------------------
create table if not exists products (
  id             uuid primary key default gen_random_uuid(),
  name           varchar(200) not null,
  slug           varchar(220) not null unique,
  description    text,
  price          numeric(10,2) not null,
  discount_price numeric(10,2),
  sku            varchar(60) unique,
  category_id    uuid references categories(id) on delete set null,
  fabric         varchar(100),
  blouse         varchar(100),        -- e.g. "Unstitched", "Attached"
  color          varchar(50),
  size           varchar(50),
  images         jsonb default '[]',  -- array of image URLs
  in_stock       boolean not null default true,
  stock_qty      integer not null default 0,
  rating_avg     numeric(2,1) default 0,
  rating_count   integer default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index if not exists idx_products_category on products(category_id);

-- ---------------------------------------------------------
-- 5. CART / CART_ITEMS
-- ---------------------------------------------------------
create table if not exists cart (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null unique references users(id) on delete cascade,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists cart_items (
  id          uuid primary key default gen_random_uuid(),
  cart_id     uuid not null references cart(id) on delete cascade,
  product_id  uuid not null references products(id) on delete cascade,
  quantity    integer not null default 1 check (quantity > 0),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (cart_id, product_id)
);

-- ---------------------------------------------------------
-- 6. WISHLIST
-- ---------------------------------------------------------
create table if not exists wishlist (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references users(id) on delete cascade,
  product_id  uuid not null references products(id) on delete cascade,
  created_at  timestamptz not null default now(),
  unique (user_id, product_id)
);

-- ---------------------------------------------------------
-- 7. ORDERS
-- ---------------------------------------------------------
create table if not exists orders (
  id               uuid primary key default gen_random_uuid(),
  order_number     varchar(30) unique not null,
  user_id          uuid not null references users(id) on delete cascade,
  address_id       uuid references addresses(id) on delete set null,
  subtotal         numeric(10,2) not null,
  discount         numeric(10,2) not null default 0,
  shipping_charge  numeric(10,2) not null default 0,
  total_amount     numeric(10,2) not null,
  payment_method   varchar(30),               -- COD | UPI | CARD | NETBANKING
  payment_status   varchar(20) not null default 'pending', -- pending|paid|failed|refunded
  order_status     varchar(20) not null default 'placed',  -- placed|confirmed|shipped|delivered|cancelled
  coupon_code      varchar(40),
  estimated_delivery date,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- ---------------------------------------------------------
-- 8. ORDER_ITEMS
-- ---------------------------------------------------------
create table if not exists order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references orders(id) on delete cascade,
  product_id  uuid references products(id) on delete set null,
  product_name varchar(200) not null,  -- snapshot at time of order
  price       numeric(10,2) not null,  -- snapshot price
  quantity    integer not null check (quantity > 0),
  size        varchar(50),
  color       varchar(50),
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------
-- 9. PAYMENTS
-- ---------------------------------------------------------
create table if not exists payments (
  id               uuid primary key default gen_random_uuid(),
  order_id         uuid not null references orders(id) on delete cascade,
  gateway_payment_id varchar(120), -- Razorpay/Stripe payment id
  method           varchar(30),
  amount           numeric(10,2) not null,
  status           varchar(20) not null default 'pending', -- pending|success|failed|refunded
  paid_at          timestamptz,
  created_at       timestamptz not null default now()
);

-- ---------------------------------------------------------
-- 10. REVIEWS
-- ---------------------------------------------------------
create table if not exists reviews (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid not null references products(id) on delete cascade,
  user_id     uuid not null references users(id) on delete cascade,
  rating      integer not null check (rating between 1 and 5),
  comment     text,
  created_at  timestamptz not null default now(),
  unique (product_id, user_id)
);

-- ---------------------------------------------------------
-- 11. COUPONS (Admin panel: Coupons & Discounts)
-- ---------------------------------------------------------
create table if not exists coupons (
  id              uuid primary key default gen_random_uuid(),
  code            varchar(40) not null unique,
  description     varchar(255),
  discount_type   varchar(20) not null default 'percentage', -- percentage|flat
  discount_value  numeric(10,2) not null,
  min_order_value numeric(10,2) default 0,
  max_uses        integer,
  used_count      integer not null default 0,
  active          boolean not null default true,
  expires_at      timestamptz,
  created_at      timestamptz not null default now()
);

-- ---------------------------------------------------------
-- updated_at auto-touch trigger
-- ---------------------------------------------------------
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

do $$
declare t text;
begin
  foreach t in array array['users','addresses','categories','products','cart','cart_items','orders']
  loop
    execute format('drop trigger if exists trg_set_updated_at on %I;', t);
    execute format('create trigger trg_set_updated_at before update on %I for each row execute function set_updated_at();', t);
  end loop;
end $$;

-- ---------------------------------------------------------
-- Row Level Security (recommended defaults — adjust to your auth setup)
-- ---------------------------------------------------------
alter table users enable row level security;
alter table addresses enable row level security;
alter table cart enable row level security;
alter table cart_items enable row level security;
alter table wishlist enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table payments enable row level security;
alter table reviews enable row level security;

-- products & categories are public read
alter table products enable row level security;
alter table categories enable row level security;

create policy "Public read products" on products for select using (true);
create policy "Public read categories" on categories for select using (true);

-- NOTE: Since this backend uses its own JWT auth (service role key on the
-- server), RLS policies above mainly protect against direct client access.
-- If you also expose Supabase client-side, add auth.uid() based policies,
-- e.g.:
-- create policy "Users manage own addresses" on addresses
--   for all using (auth.uid() = user_id);
