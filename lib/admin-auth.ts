import { createHmac, timingSafeEqual } from 'crypto';
import { NextResponse } from 'next/server';

// Admin sessions last 8 hours.
const SESSION_MS = 8 * 60 * 60 * 1000;

// The passcode must be set as the ADMIN_PASSCODE environment variable
// (locally in .env.local, in production in the Vercel project settings).
// With no passcode set, admin login is disabled.
function getPasscode(): string | null {
  const passcode = process.env.ADMIN_PASSCODE;
  return passcode && passcode.length >= 8 ? passcode : null;
}

function sign(value: string, secret: string): string {
  return createHmac('sha256', secret).update(value).digest('hex');
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

export function isAdminConfigured(): boolean {
  return getPasscode() !== null;
}

export function checkPasscode(candidate: unknown): boolean {
  const passcode = getPasscode();
  return passcode !== null && typeof candidate === 'string' && safeEqual(candidate, passcode);
}

// Token format: "<expiry ms>.<hmac of expiry>". Signed with the passcode,
// so changing the passcode logs every session out.
export function createAdminToken(): string {
  const passcode = getPasscode();
  if (!passcode) throw new Error('ADMIN_PASSCODE is not configured');
  const expires = String(Date.now() + SESSION_MS);
  return `${expires}.${sign(`admin:${expires}`, passcode)}`;
}

function isValidToken(token: string | null): boolean {
  const passcode = getPasscode();
  if (!passcode || !token) return false;
  const [expires, signature] = token.split('.');
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  return safeEqual(signature, sign(`admin:${expires}`, passcode));
}

// Call at the top of every admin route handler:
//   const denied = requireAdmin(request); if (denied) return denied;
export function requireAdmin(request: Request): NextResponse | null {
  const header = request.headers.get('authorization') ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (isValidToken(token)) return null;
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}
