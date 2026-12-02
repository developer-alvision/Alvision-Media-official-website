/**
 * Signed session tokens for the admin console.
 *
 * Replaces the previous "JSON in a cookie" scheme, which allowed anyone to
 * forge an admin session by hand-crafting the cookie value. Sessions are now
 * HMAC-SHA256 signed (Web Crypto - compatible with both the Edge/proxy runtime
 * and the Node.js runtime) and carry an expiry timestamp.
 *
 * IMPORTANT: set AUTH_SECRET in your environment (e.g. Vercel project settings).
 * The fallback below only exists so local dev does not crash; it must not be
 * relied on in production.
 */

export interface SessionPayload {
  id: string;
  name: string;
  email: string;
  role: string;
  exp: number; // epoch milliseconds
}

const SESSION_MAX_AGE_MS = 24 * 60 * 60 * 1000; // 1 day

function getSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    console.warn('[auth] AUTH_SECRET is not set - using an insecure fallback secret. Set AUTH_SECRET before deploying.');
    return 'insecure-dev-secret-change-me';
  }
  return secret;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(value: string): Uint8Array {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function hmac(data: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(getSecret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  return toBase64Url(new Uint8Array(signature));
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function createSessionToken(user: { id: string; name: string; email: string; role: string }): Promise<{
  token: string;
  maxAge: number;
}> {
  const payload: SessionPayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    exp: Date.now() + SESSION_MAX_AGE_MS,
  };
  const body = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const signature = await hmac(body);
  return { token: `${body}.${signature}`, maxAge: Math.floor(SESSION_MAX_AGE_MS / 1000) };
}

export async function verifySessionToken(token: string | undefined | null): Promise<SessionPayload | null> {
  if (!token) return null;
  const dotIndex = token.lastIndexOf('.');
  if (dotIndex <= 0) return null;
  const body = token.slice(0, dotIndex);
  const signature = token.slice(dotIndex + 1);
  try {
    const expected = await hmac(body);
    if (!safeEqual(signature, expected)) return null;
    const payload = JSON.parse(new TextDecoder().decode(base64UrlToBytes(body))) as SessionPayload;
    if (!payload || typeof payload.exp !== 'number' || payload.exp < Date.now()) return null;
    if (!payload.id || !payload.role) return null;
    return payload;
  } catch {
    return null;
  }
}

export const SESSION_COOKIE_NAME = 'alvision_session';

export function jsonUnauthorized(): Response {
  return new Response(JSON.stringify({ error: 'Unauthorized. Please sign in to the admin console.' }), {
    status: 401,
    headers: { 'Content-Type': 'application/json' },
  });
}
