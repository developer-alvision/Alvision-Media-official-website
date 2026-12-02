import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Simplistic in-memory rate limiter cache for edge proxy
const ipCache = new Map<string, Array<number>>();
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 100; // Allow max 100 requests per minute per IP

export async function proxy(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || '127.0.0.1';

  // Rate Limiting Check
  const now = Date.now();
  let timestamps = ipCache.get(ip) || [];

  // Clean expired timestamps
  timestamps = timestamps.filter(t => now - t < RATE_LIMIT_WINDOW);

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    return new NextResponse(
      JSON.stringify({ error: 'Too many requests. Rate limit exceeded.' }),
      { status: 429, headers: { 'Content-Type': 'application/json' } }
    );
  }

  timestamps.push(now);
  ipCache.set(ip, timestamps);

  // Set security headers
  const response = NextResponse.next();
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  return response;
}

// Config to specify matching paths
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|assets).*)',
  ],
};
