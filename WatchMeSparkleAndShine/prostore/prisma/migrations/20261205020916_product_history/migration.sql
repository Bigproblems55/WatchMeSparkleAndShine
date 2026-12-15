-- AlterTable
ALTER TABLE "User" ALTER COLUMN "referralCode" SET DEFAULT upper(substr(replace(gen_random_uuid()::text, '-'::text, ''::text), 1, 12));
