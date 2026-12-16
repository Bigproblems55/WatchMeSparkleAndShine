# Signup verification

Deploy the prostore directory as the Vercel project root. The existing Prisma VerificationToken and User tables support this flow without a migration.

Before deploying, set the following production environment variables in Vercel.

- Set NEXT_PUBLIC_SERVER_URL, NEXTAUTH_URL and NEXTAUTH_URL_INTERNAL to `https://watchmesparkleandshine.com` in production. The www hostname has no DNS record. For an old verification link, remove only `www.` and keep the full path and query string.
- Set RESEND_API_KEY and SENDER_EMAIL for a verified Resend domain.
- Keep AUTH_SECRET or NEXTAUTH_SECRET stable. Changing the signing secret invalidates outstanding links. Signing in again requests a fresh link.
- Generate a separate CRON_SECRET with `openssl rand -hex 32` and save it only in Vercel's environment settings.

After deploying, confirm that Vercel lists /api/cron/unverified at 08:00 UTC daily. Without CRON_SECRET the route rejects requests. The first daily run after the deadline removes expired accounts. Review failed runs in the Vercel logs.

Test with a new inbox you control. Confirm sign-in is blocked until the link and password are used together. After one minute, signing in with the correct password sends another link without changing the deadline. Confirm that signing in works after verification and that the link cannot be reused.

Only new customer and advertiser registrations create signup records. Existing accounts have no signup record and are excluded. Cleanup skips verified accounts, other roles and accounts with orders. Investigate retained expired signup records manually.
