# BSM DATA SUBS

Mobile-responsive Nigerian services platform built with Next.js, TypeScript, PostgreSQL, Prisma and Auth.js.

## This stage includes

- Validated registration with bcrypt password hashing, automatic wallet creation and credential login.
- Protected user dashboard with wallet balance, funding, transaction history and order history.
- Paystack funding initialization and signature-checked, idempotent wallet-credit webhook.
- MTN, Airtel, Glo and 9mobile data/airtime interfaces with Nigerian-number validation.
- Role-gated admin dashboard connected to database counts, wallet funding totals, transactions and service-order records.
- Responsive desktop/mobile account navigation and server-side authorization.

## Local setup

1. Install Node.js 20+ and a PostgreSQL database.
2. Copy `.env.example` to `.env.local`; set `DATABASE_URL`, a long random `AUTH_SECRET`, and `NEXT_PUBLIC_APP_URL`.
3. Install dependencies: `npm install`.
4. Generate the Prisma client and apply the initial schema: `npx prisma generate && npx prisma migrate dev --name init`.
5. Run checks with `npm run lint` (TypeScript check) and build with `npm run build`.
6. Start the development server: `npm run dev`, then open `http://localhost:3000`.
7. Register at `/register`, sign in at `/login`, and use the dashboard. Registration creates the user and zero-balance wallet atomically via Prisma nested create.

## Paystack setup needed for wallet funding

Set `PAYSTACK_SECRET_KEY` to a Paystack test secret key. Configure the provider's webhook URL to `https://YOUR_HOST/api/payments/webhook`; use HTTPS in deployment. The app creates a pending funding record before initializing checkout. It credits the wallet only on a valid HMAC-signed `charge.success` event whose reference, amount and NGN currency match the stored pending funding transaction. The webhook claims a pending transaction exactly once to avoid duplicate credits. Test the complete flow with Paystack test mode before switching credentials to live mode.

## VTU integration still requires external setup

The data and airtime pages intentionally do not submit orders or deduct wallets. Live purchases require all of the following before safely enabling fulfillment:

1. Select and contract with a Nigerian VTU provider that supports MTN, Airtel, Glo and 9mobile.
2. Obtain provider API credentials and endpoint/product documentation; configure `VTU_API_BASE_URL` and `VTU_API_KEY` as server-only secrets.
3. Implement and test that provider's product catalog, purchase adapter, idempotency, status reconciliation, timeouts, reversal/refund behavior and wallet ledger entries.
4. Only then enable submission and debit handling. Do not treat `.env.example` values, a successful HTTP request or an unverified callback as proof of a delivered service.

The current provider fields alone do not enable VTU orders. Plans and prices are intentionally not invented or represented as live.

## Admin and production notes

A new registration is always a regular `USER`. To promote an admin, use a controlled database operation (for example Prisma Studio in a protected environment) to set that user's role to `ADMIN`; there is no public role assignment endpoint. Before production, add rate limiting, email verification, password recovery, audit/monitoring, automated tests, backups, privacy/retention review and deployment security checks. Never commit `.env.local` or provider/payment secrets.
