import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifySessionToken, SESSION_COOKIE_NAME, jsonUnauthorized } from '@/lib/session';

export async function GET(request: Request) {
  const cookie = request.headers.get('cookie')?.match(new RegExp(`${SESSION_COOKIE_NAME}=([^;]+)`))?.[1];
  if (!(await verifySessionToken(cookie))) return jsonUnauthorized();
  try {
    const stats = db.getDashboardStats();
    return NextResponse.json(stats);
  } catch {
    return NextResponse.json({ error: 'Failed to calculate statistics' }, { status: 500 });
  }
}
