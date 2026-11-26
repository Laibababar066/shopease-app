# ShopEase

ShopEase is a responsive, full-stack demo store built for repeatable UI automation. It includes a seeded product catalog, registration and login, a persistent browser cart, simulated checkout, order history, profile editing, and contact/newsletter forms. Demo card selection never sends or stores financial details.

## Technology

- Next.js App Router, React, and TypeScript
- Tailwind CSS 4 with a small set of custom storefront styles
- SQLite with Prisma ORM
- bcrypt password hashing and database-backed HTTP-only sessions
- Zod request validation and Lucide React icons

## Setup

Requirements: Node.js 20.9 or newer and npm.

```powershell
npm install
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

The app runs at `http://localhost:3000`. `.env.example` contains the local SQLite URL. The database file is created under `prisma/dev.db` and is ignored by git.

## Seed Data

The seed script is idempotent and inserts 12 fixed products across five categories plus one predictable development account. Inventory includes a sold-out product and a low-stock product.

Test account (local development only):

- Email: `test@shopease.local`
- Password: `ShopEaseTest123!`

Do not use these credentials outside the local demo environment.

Reset the database and restore the original user/catalog data with:

```powershell
npm run db:reset
```

This command deletes local users, orders, newsletter subscriptions, and contact submissions before reseeding.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run start` serves the production build.
- `npm run lint` runs ESLint.
- `npm run typecheck` runs the TypeScript compiler without emitting files.
- `npm run db:generate` generates the Prisma client.
- `npm run db:push` applies the Prisma schema to the local SQLite database.
- `npm run db:seed` inserts the fixed development account and catalog.
- `npm run db:reset` recreates the local database and seed data.

## Routes

- `/` storefront home
- `/shop` catalog search, category/price filters, sorting, and result count
- `/categories` category directory
- `/products/[slug]` product detail
- `/about` store information
- `/contact` contact form
- `/login` and `/register` authentication
- `/cart` persistent cart
- `/checkout` authenticated simulated checkout
- `/orders` signed-in order history
- `/orders/[orderNumber]` order details
- `/profile` profile, password, and logout controls (sign-in required)

Important flows expose stable `data-testid` selectors. Checkout requires a signed-in account; order and profile APIs return `401` when accessed without a session. Session cookies are HTTP-only and contain opaque tokens whose hashes are stored in SQLite.
