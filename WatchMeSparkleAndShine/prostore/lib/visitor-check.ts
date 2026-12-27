import { createHmac, timingSafeEqual } from 'node:crypto';

export const clearanceCookie = 'visitor-clearance';
export const clearanceSeconds = 4 * 60 * 60;

function signature(expiry: string, agent: string) {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  if (!secret) throw new Error('Missing authentication secret');
  return createHmac('sha256', secret).update(JSON.stringify(['visitor-check-v1', expiry, agent])).digest('hex');
}

export function issueClearance(agent: string) {
  const expiry = String(Date.now() + clearanceSeconds * 1000);
  return expiry + '.' + signature(expiry, agent);
}

export function hasClearance(cookie: string, agent: string) {
  const match = /^(\d{13})\.([a-f0-9]{64})$/.exec(cookie);
  if (!match || Number(match[1]) <= Date.now()) return false;
  return timingSafeEqual(Buffer.from(match[2]), Buffer.from(signature(match[1], agent)));
}
