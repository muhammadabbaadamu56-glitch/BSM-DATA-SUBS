# BSM DATA SUBS

A mobile-responsive Nigerian data and airtime platform starter built with Next.js, TypeScript, PostgreSQL, Prisma and Paystack. This commit establishes the application structure, account authentication, wallet ledger, Paystack wallet funding and a role-protected admin overview.

## Project structure

- `src/app/` — public landing page, dashboard, admin overview and server API routes.
- `src/app/api/auth/` — Auth.js credential sign-in session endpoints.
- `src/app/api/register/` — validated user registration with bcrypt password hashing.
- `src/app/api/payments/` — authenticated Paystack initialization and signed webhook processing.
- `src/lib/` — Prisma client and authentication configuration.
- `prisma/schema.prisma` — users, roles, wallets, payment transactions, service orders and Auth.js models.

## Run locally

1. Install Node.js 20+ and a PostgreSQL database.
2. Copy `.env.example` to `.env.local`; set `DATABASE_URL`, a random `AUTH_SECRET`, and `NEXT_PUBLIC_APP_URL`.
3. Install packages: `npm install`.
4. Generate Prisma Client and create the database tables: `npx prisma generate && npx prisma migrate dev --name init`.
5. Start the app: `npm run dev` and open `http://localhost:3000`.
6. Register via `/register` (registration screen is the next UI task; the validated API is available at `POST /api/register` with `{ "name", "email", "password" }`). Sign-in screen is also still to be added; Auth.js credentials are ready at `/api/auth`.

## Payment setup

Set `PAYSTACK_SECRET_KEY` using a Paystack test key first. In the Paystack dashboard, configure the webhook URL as `https://YOUR_HOST/api/payments/webhook`. Wallet funding initialization requires an authenticated session and JSON `{ "amountNaira": 1000 }` at `POST /api/payments/initialize`. It returns an `authorizationUrl`; the wallet is credited only after a valid signed `charge.success` event with matching reference, NGN currency and amount. Test payment flows before enabling live keys.

## Important remaining work before production

- Build sign-in and registration forms and connect the dashboard funding form to the JSON endpoint (the present pages are the responsive UI foundation).
- Choose a Nigerian VTU/data provider, implement its authenticated API adapter, product catalog, purchase reconciliation, idempotency, timeout handling and refunds. The schema supports orders, but purchases are intentionally not simulated or sent to an unconfigured vendor.
- Create the first admin securely by changing a registered user's `role` to `ADMIN` directly through a controlled database/admin operation. Never trust a client-provided role.
- Add rate limiting, email verification/password reset, audit logs, monitoring, automated tests, backup/retention policies and a deployment review. Protect secret environment variables and use HTTPS in production.

The repository is an initial implementation, not a claim that data/airtime fulfillment is live. Provider credentials and account setup are required before real VTU transactions can be completed.
