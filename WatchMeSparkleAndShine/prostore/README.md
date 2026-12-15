This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Stripe sandbox and Cash App Pay

The store receives Stripe events at `/api/webhooks/stripe`. Use keys and signing secrets from the same sandbox. Never put a signing secret in a `NEXT_PUBLIC_` variable.

### Local checkout

1. [Install the Stripe CLI](https://docs.stripe.com/stripe-cli/install) and run `stripe login` for your sandbox.
2. Run the following from a separate terminal and leave it open.

```sh
stripe listen --events charge.succeeded,payment_intent.succeeded,payment_intent.payment_failed,checkout.session.completed,checkout.session.async_payment_succeeded,checkout.session.async_payment_failed --forward-to http://localhost:3000/api/webhooks/stripe
```

3. Set `STRIPE_WEBHOOK_SECRET` in `prostore/.env.local` to the signing secret printed by the listener. Keep the deployed signing secret separate. Set `NEXT_PUBLIC_SERVER_URL=http://localhost:3000` for local redirects.
4. Restart `npm run dev`. Start a fresh test checkout from the store. Choose **Authorize Test Payment** on Stripe's test page. Check for a 200 response in the listener and confirm the purchase in the dashboard. Test failure separately with a new sandbox checkout.
5. A generic CLI-generated payment lacks the store's purchase metadata. Use a checkout created by this store to verify activation.

### Vercel sandbox

1. Deploy the updated handler and set `NEXT_PUBLIC_SERVER_URL` to the deployed HTTPS origin before building.
2. In Stripe's [Workbench webhooks](https://dashboard.stripe.com/webhooks), select the matching sandbox and edit the existing endpoint for `https://<store-host>/api/webhooks/stripe`. Keep `charge.succeeded` and add the five other event names in the command above.
3. In Vercel, set `STRIPE_WEBHOOK_SECRET` to that endpoint's signing secret, and use matching sandbox Stripe keys. Redeploy after environment variable changes.
4. Check the endpoint's event deliveries. A 400 response may indicate a signature or mode mismatch. A 500 response requires checking server logs and configuration before retrying.

If local and deployed servers use the same sandbox and database, both can receive the same payment. Deploy the updated handler before testing both together. Subscription and add-on activation use conditional writes so a retry cannot extend a subscription or replenish spent credits.

### Location-based Stripe Tax

Before deployment, enter the head-office address in [Stripe Tax settings](https://dashboard.stripe.com/test/settings/tax) and configure the sandbox registrations for the locations you want to test. Configure live mode separately. Review the [product classifications](https://docs.stripe.com/tax/tax-codes) against your catalog. Run the database migrations and regenerate Prisma Client before building.

Store orders use the shipping address, USD prices excluding tax, general tangible goods (`txcd_99999999`), and separate shipping. Coupons, referral credits and reward points are discounts on merchandise first, then shipping. Checkout requests a fresh calculation on submission. A failure blocks the order. A successful calculation may return zero. Stripe PaymentIntents link the calculation for tax reporting. Other payment processors use the calculated store total but do not automatically record tax transactions in Stripe. Bitcoin testnet skips tax.

Stripe Checkout for advertiser plans and add-ons uses the billing address and Website Advertising (`txcd_10701000`). Test a registered destination and a destination outside your registrations. Compare checkout, payment and order amounts and verify one activation after duplicate deliveries.

For two sandbox destinations on the same URL, use the new destination's signing secret as `STRIPE_WEBHOOK_SECRET` and optionally the old one's as `STRIPE_WEBHOOK_SECRET_PREVIOUS`. Redeploy, resend a failed event from each destination and check for HTTP 200. Remove the previous variable after retiring the duplicate destination. The Stripe CLI signing secret belongs only in local development.
