import { NextRequest, NextResponse } from 'next/server';
import { clearanceCookie, clearanceSeconds, issueClearance } from '@/lib/visitor-check';

const headers = { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'strict-origin-when-cross-origin' };

function providers() {
  return [
    {
      id: 'turnstile', label: 'Cloudflare Turnstile', widget: 'cf-turnstile',
      sitekey: process.env.TURNSTILE_SITE_KEY, secret: process.env.TURNSTILE_SECRET_KEY,
      script: 'https://challenges.cloudflare.com/turnstile/v0/api.js',
      verify: 'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    },
    {
      id: 'hcaptcha', label: 'hCaptcha', widget: 'h-captcha',
      sitekey: process.env.HCAPTCHA_SITE_KEY, secret: process.env.HCAPTCHA_SECRET_KEY,
      script: 'https://js.hcaptcha.com/1/api.js', verify: 'https://api.hcaptcha.com/siteverify',
    },
  ].filter(p => p.secret && p.sitekey && /^[\w-]+$/.test(p.sitekey));
}

function destination(request: NextRequest) {
  const path = request.nextUrl.searchParams.get('next') || '/';
  const home = new URL('/', request.url);
  if (!path.startsWith('/')) return home;
  const target = new URL(path, home);
  return target.origin === home.origin ? target : home;
}

function challenge(request: NextRequest, status = 200, message = '') {
  const available = providers();
  const selected = available.find(p => p.id === request.nextUrl.searchParams.get('provider')) || available[0];
  if (!selected) return new Response('Visitor verification is temporarily unavailable.', { status: 503, headers });
  const other = available.find(p => p !== selected);
  const alternate = new URLSearchParams(request.nextUrl.searchParams);
  if (other) alternate.set('provider', other.id);
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Visitor check | Watch Me Sparkle and Shine</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#faf6f8;color:#31232c;font:1rem/1.6 system-ui}main{width:min(90vw,28rem)}h1{font:2.4rem Georgia,serif}a{color:inherit}button{margin:1rem 0;padding:.6rem 1rem}</style>
<main><h1>Visitor check</h1><p>Complete the check to enter Watch Me Sparkle and Shine.</p>
${message ? `<p role="alert">${message}</p>` : ''}
<form method="post"><div class="${selected.widget}" data-sitekey="${selected.sitekey}" data-action="visitor_check"></div>
<button type="submit">Continue to store</button></form>
${other ? `<a href="?${alternate.toString().replaceAll('&', '&amp;')}">Use ${other.label} instead</a>` : ''}
<noscript><p>Enable JavaScript to load verification.</p></noscript></main>
<script src="${selected.script}" async defer></script></html>`,
    { status, headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' } });
}

export function GET(request: NextRequest) {
  return challenge(request);
}

export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== request.nextUrl.origin) return new Response(null, { status: 403, headers });
  const available = providers();
  const selected = available.find(p => p.id === request.nextUrl.searchParams.get('provider')) || available[0];
  if (!selected) return challenge(request);
  const form = await request.formData().catch(() => null);
  const token = form?.get(selected.widget + '-response');
  if (typeof token !== 'string' || !token || token.length > 16384) {
    return challenge(request, 400, 'Please complete the verification before continuing.');
  }
  const body = new URLSearchParams({ secret: selected.secret!, response: token });
  if (selected.id === 'hcaptcha') body.set('sitekey', selected.sitekey!);
  try {
    const result = await fetch(selected.verify, { method: 'POST', body, cache: 'no-store', signal: AbortSignal.timeout(6000) });
    if (!result.ok) throw new Error('Provider unavailable');
    const verdict = await result.json();
    if (verdict.success !== true || (selected.id === 'turnstile' &&
        (verdict.action !== 'visitor_check' || verdict.hostname !== request.nextUrl.hostname))) {
      console.warn('visitor_check: verification rejected', selected.id);
      return challenge(request, 403, 'Verification did not pass. Please try again.');
    }
    const response = NextResponse.redirect(destination(request), { status: 303, headers });
    response.cookies.set(clearanceCookie, issueClearance(request.headers.get('user-agent') || ''), {
      httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: clearanceSeconds,
    });
    return response;
  } catch {
    return challenge(request, 503, 'Verification is temporarily unavailable. Please try again.');
  }
}
