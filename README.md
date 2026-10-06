# Vastramaya

<p align="center">
  <strong>A Modern Fashion E-Commerce Platform</strong>
</p>

<p align="center">
  A full-stack e-commerce application designed to provide a seamless online shopping experience for fashion and lifestyle products.
</p>

<p align="center">
  <a href="https://vastramaya.co.in">Live Website</a>
  ·
  <a href="#features">Features</a>
  ·
  <a href="#technology-stack">Technology Stack</a>
  ·
  <a href="#getting-started">Getting Started</a>
</p>

---

## Overview

**Vastramaya** is a full-stack e-commerce platform developed as a collaborative project.

The platform provides a complete shopping workflow, from product discovery and authentication to cart management, checkout, payment processing, order tracking, and administration.

The repository contains three primary applications:

- **Customer Storefront** — public shopping experience
- **Admin Dashboard** — product, order, user, and analytics management
- **Backend API** — authentication, products, orders, payments, and database services

---

## Features

### Customer Storefront

- Responsive e-commerce interface
- Product catalogue
- Product detail pages
- Product search
- Product filtering
- Category-based browsing
- Product pagination
- AI-assisted product search/recommendation interface
- Shopping cart
- User authentication
- Google OAuth authentication
- User profile management
- Password recovery and reset
- Product reviews and ratings
- Order placement
- Order history
- Order details
- Checkout
- Online payments
- Newsletter subscription
- FAQ and contact pages
- Responsive navigation
- Animated UI interactions

### Admin Dashboard

- Dashboard overview
- Sales statistics
- Order statistics
- Monthly sales analytics
- Revenue visualization
- Top-selling products
- Product management
- Product creation
- Product editing
- Product deletion
- Product image uploads
- Product specifications management
- Product care information
- User management
- Order management
- Admin authentication
- Password recovery and reset

### Backend

- REST API architecture
- JWT authentication
- Google OAuth 2.0
- PostgreSQL database
- Product APIs
- Order APIs
- Admin APIs
- Payment processing
- Stripe webhook handling
- Cloudinary integration
- Email functionality
- File uploads
- Centralized error handling
- Authentication middleware
- Protected routes

---

## Architecture

```text
                         VASTRAMAYA
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
       Customer Store   Admin Dashboard   Backend API
          React/Vite       React/Vite      Node/Express
              │              │              │
              └──────────────┼──────────────┘
                             │
                 ┌───────────┼───────────┐
                 │           │           │
                 ▼           ▼           ▼
             PostgreSQL   Cloudinary   Stripe
                 │
                 ▼
            Application Data
```

---

## Technology Stack

### Customer Frontend

| Technology | Purpose |
|---|---|
| React 19 | UI development |
| Vite | Development and build tooling |
| React Router | Client-side routing |
| Redux Toolkit | Global state management |
| Axios | API communication |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | UI icons |
| React Toastify | Notifications |
| Stripe React SDK | Payment integration |

### Admin Dashboard

| Technology | Purpose |
|---|---|
| React 19 | Dashboard interface |
| Vite | Development and build tooling |
| React Router | Routing |
| Redux Toolkit | State management |
| Axios | API communication |
| Tailwind CSS | Styling |
| Recharts | Analytics and charts |
| Lucide React | Icons |
| React Toastify | Notifications |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express 5 | REST API framework |
| PostgreSQL | Relational database |
| `pg` | PostgreSQL client |
| JWT | Authentication |
| bcrypt | Password hashing |
| Passport.js | Authentication middleware |
| Google OAuth 2.0 | Social authentication |
| Stripe | Payment processing |
| Cloudinary | Media management |
| Nodemailer | Email functionality |
| Express File Upload | File uploads |
| CORS | Cross-origin requests |
| dotenv | Environment configuration |

---

## Repository Structure

```text
Vastramaya/
├── config/
│   ├── config.env
│   └── passport.js
│
├── controllers/
│   ├── adminController.js
│   ├── authController.js
│   ├── orderController.js
│   └── productController.js
│
├── database/
│   └── db.js
│
├── frontend/
│   ├── users/
│   │   ├── public/
│   │   └── src/
│   │       ├── components/
│   │       ├── contexts/
│   │       ├── data/
│   │       ├── lib/
│   │       ├── pages/
│   │       └── store/
│   │
│   └── dashboard/
│       ├── public/
│       └── src/
│           ├── components/
│           ├── lib/
│           ├── modals/
│           ├── pages/
│           └── store/
│
├── middlewares/
│   ├── authMiddleware.js
│   ├── catchAsyncError.js
│   └── errorMiddleware.js
│
├── models/
│   ├── orderItemsTable.js
│   ├── ordersTable.js
│   ├── paymentsTable.js
│   ├── productReviewsTable.js
│   ├── productTable.js
│   ├── shippinginfoTable.js
│   └── userTable.js
│
├── router/
│   ├── adminRoutes.js
│   ├── authRoutes.js
│   ├── orderRoutes.js
│   └── productRoutes.js
│
├── utils/
│   ├── createTables.js
│   ├── generateForgotPasswordEmailTemplate.js
│   ├── generatePaymentIntent.js
│   ├── generateResetPasswordToken.js
│   ├── getAIRecommendation.js
│   ├── jwtToken.js
│   └── sendEmail.js
│
├── app.js
├── server.js
└── package.json
```

---

## Application Flow

### Shopping Flow

```text
Browse Products
      │
      ▼
Product Details
      │
      ▼
Add to Cart
      │
      ▼
Checkout
      │
      ▼
Create Order
      │
      ▼
Stripe Payment
      │
      ▼
Payment Webhook
      │
      ├── Update Payment Status
      ├── Mark Order as Paid
      └── Update Product Stock
```

### Authentication Flow

```text
User
 │
 ├── Email / Password ──► JWT Authentication
 │
 └── Google OAuth ──────► Passport.js
                              │
                              ▼
                         Authenticated User
```

---

## Database

Vastramaya uses **PostgreSQL** as its primary database.

The data model includes tables for:

- Users
- Products
- Product Reviews
- Orders
- Order Items
- Payments
- Shipping Information

Database initialization is handled through:

```text
utils/createTables.js
```

---

## API Modules

The backend organizes functionality into dedicated route modules.

| Module | Base Route | Purpose |
|---|---|---|
| Authentication | `/api/v1/auth` | Registration, login, OAuth, profile, password flows |
| Products | `/api/v1/product` | Product catalogue and product operations |
| Admin | `/api/v1/admin` | Dashboard and administrative operations |
| Orders | `/api/v1/order` | Order creation and management |
| Payments | `/api/v1/payment/webhook` | Stripe webhook processing |

---

## Authentication

Vastramaya supports multiple authentication mechanisms.

### Email & Password

Passwords are hashed using **bcrypt** before storage.

### Google OAuth

Google authentication is implemented using **Passport.js** and the Google OAuth 2.0 strategy.

### JWT

JSON Web Tokens are used for authenticated application requests.

---

## Payment Integration

The platform uses **Stripe** for online payment processing.

The backend handles Stripe webhook events to synchronize payment and order state.

### Payment Flow

1. Customer creates an order.
2. Backend creates a Stripe payment intent.
3. Customer completes payment.
4. Stripe sends a webhook event.
5. Backend verifies the webhook.
6. Payment status is updated.
7. Order is marked as paid.
8. Ordered product inventory is updated.

This ensures payment confirmation and inventory changes are handled server-side.

---

## Media Management

**Cloudinary** is used for product and profile media management.

Uploaded images are transferred to Cloudinary rather than being permanently stored on the application server.

---

## Email Services

**Nodemailer** is used for application email workflows, including:

- Forgot password emails
- Password reset emails
- Authentication-related notifications

---

## Getting Started

### Prerequisites

Install the following:

- Node.js
- npm
- PostgreSQL
- Git

Third-party services may also require configuration:

- Stripe
- Google OAuth
- Cloudinary
- SMTP provider

---

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Vastramaya
```

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Install Customer Frontend Dependencies

```bash
cd frontend/users
npm install
```

### 4. Install Admin Dashboard Dependencies

```bash
cd ../dashboard
npm install
```

---

## Environment Configuration

Create the required environment variables for the backend.

Example:

```env
PORT=5000

FRONTEND_URL=http://localhost:5173
DASHBOARD_URL=http://localhost:5174

JWT_SECRET_KEY=<your-secret>
JWT_EXPIRES_IN=4d
COOKIE_EXPIRES_IN=7

SMTP_SERVICE=<smtp-service>
SMTP_MAIL=<smtp-email>
SMTP_PASSWORD=<smtp-password>
SMTP_HOST=<smtp-host>
SMTP_PORT=<smtp-port>

CLOUDINARY_CLIENT_NAME=<cloudinary-name>
CLOUDINARY_CLIENT_API=<cloudinary-api-key>
CLOUDINARY_CLIENT_SECRET=<cloudinary-secret>

STRIPE_SECRET_KEY=<stripe-secret-key>
STRIPE_WEBHOOK_SECRET=<stripe-webhook-secret>
STRIPE_FRONTEND_KEY=<stripe-publishable-key>

GOOGLE_CLIENT_ID=<google-client-id>
GOOGLE_CLIENT_SECRET=<google-client-secret>
GOOGLE_CALLBACK_URL=http://localhost:5000/api/v1/auth/google/callback
```

> **Important:** Never commit real API keys, database credentials, OAuth secrets, Stripe keys, SMTP credentials, or other sensitive values to Git.

---

## Running Locally

Run the three application layers independently.

### Backend

From the repository root:

```bash
npm run dev
```

The backend uses port `5000` by default.

### Customer Storefront

```bash
cd frontend/users
npm run dev
```

Vite normally serves the storefront at:

```text
http://localhost:5173
```

### Admin Dashboard

```bash
cd frontend/dashboard
npm run dev
```

The dashboard normally runs at:

```text
http://localhost:5174
```

---

## Production Builds

### Customer Storefront

```bash
cd frontend/users
npm run build
```

### Admin Dashboard

```bash
cd frontend/dashboard
npm run build
```

### Backend

```bash
npm start
```

---

## Development Commands

### Backend

```bash
npm run dev
npm start
```

### Customer Frontend

```bash
cd frontend/users

npm run dev
npm run build
npm run lint
npm run preview
```

### Admin Dashboard

```bash
cd frontend/dashboard

npm run dev
npm run build
npm run lint
npm run preview
```

---

## Security

The application includes several security mechanisms:

- Password hashing using bcrypt
- JWT authentication
- Cookie-based authentication support
- Google OAuth 2.0
- Protected API routes
- CORS configuration
- Stripe webhook signature verification
- Environment-based secret management
- Server-side payment processing
- Server-side inventory updates

For production deployments, HTTPS, secure cookies, restrictive CORS policies, protected secrets, database access controls, and appropriate rate limiting should be configured.

---

## Performance & User Experience

The application emphasizes a modern and responsive shopping experience through:

- Responsive layouts
- Component-based architecture
- Client-side state management
- Product pagination
- Optimized product presentation
- Animated interactions
- Toast notifications
- Mobile-friendly navigation
- Separate customer and administration interfaces

---

## Project Status

**Active Development**

Vastramaya includes the customer storefront, admin dashboard, backend API, database layer, authentication, payment integration, media management, and supporting services required for a full-stack e-commerce platform.

---

## Contributing

Contributions should follow the repository's development workflow.

1. Create a feature or fix branch.
2. Implement focused changes.
3. Run the relevant lint and build commands.
4. Test the affected functionality.
5. Commit with a clear message.
6. Push the branch.
7. Open a pull request for review.

Example:

```bash
git checkout -b feature/product-search

git add .
git commit -m "feat: improve product search"

git push origin feature/product-search
```

---

## License

The project is distributed under the license specified by the repository.

If no separate license file is present, the source code and associated assets should not be redistributed without authorization.

---

<p align="center">
  <strong>Vastramaya</strong>
  <br />
  Full-Stack Fashion E-Commerce Platform
</p>
