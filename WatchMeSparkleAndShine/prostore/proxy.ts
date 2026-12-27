import NextAuth from "next-auth";
import { NextResponse, type NextRequest, type NextFetchEvent } from "next/server";
import authConfig from "@/auth.config";
import { prisma } from "@/db/prisma";

import { clearanceCookie, hasClearance } from "@/lib/visitor-check";

const { auth } = NextAuth(authConfig);

let lastSecurityLookupWarning = 0;

const authenticatedProxy = auth(async (request, _event: NextFetchEvent) => {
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

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  const path = request.nextUrl.pathname;
  const callback = request.method === "POST" && (path === "/api/webhooks/stripe" ||
    (path === "/api/uploadthing" && request.headers.has("uploadthing-hook")));
  if (path === "/visitor-check" || path === "/api/cron/unverified" || callback) return NextResponse.next();
  if (hasClearance(request.cookies.get(clearanceCookie)?.value || "", request.headers.get("user-agent") || "")) {
    return authenticatedProxy(request, event);
  }
  const headers = { "Cache-Control": "private, no-store" };
  if (path.startsWith("/api/") || !["GET", "HEAD"].includes(request.method)) {
    return NextResponse.json({ error: "Visitor verification required" }, { status: 403, headers });
  }
  const destination = new URL("/visitor-check", request.url);
  destination.searchParams.set("next", path + request.nextUrl.search);
  return NextResponse.redirect(destination, { status: 307, headers });
}

export const config = {
  matcher: [
    "/((?!_next/static/|_next/image$).*)",
  ],
};
