import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import authConfig from "@/auth.config";
import { prisma } from "@/db/prisma";

const { auth } = NextAuth(authConfig);

let lastSecurityLookupWarning = 0;

export default auth(async (request) => {
  // Mutation endpoints and server actions perform their own authorization.
  // Avoid opening a second Prisma pool in proxy for every analytics/action POST.
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return NextResponse.next();
  }

  try {
    const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    const ipAddress = forwarded || request.headers.get('x-real-ip');
    const userId = request.auth?.user?.id;
    const [ipBan, userBan] = await Promise.all([
      ipAddress ? prisma.ipBan.findUnique({ where: { ipAddress }, select: { id: true } }) : null,
      userId ? prisma.user.findUnique({ where: { id: userId }, select: { bannedAt: true } }) : null,
    ]);
    if (ipBan || userBan?.bannedAt) {
      return new NextResponse('Access denied. This visitor has been banned for a privacy or terms-of-service violation.', { status: 403 });
    }
  } catch (error) {
    const now = Date.now();
    if (now - lastSecurityLookupWarning > 60_000) {
      const code = typeof error === 'object' && error !== null && 'code' in error
        ? String(error.code)
        : 'DATABASE_UNAVAILABLE';
      console.warn(`Request security lookup temporarily unavailable (${code}).`);
      lastSecurityLookupWarning = now;
    }
  }
  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
