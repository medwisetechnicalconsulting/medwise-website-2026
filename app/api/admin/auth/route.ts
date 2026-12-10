import { NextResponse } from 'next/server';
import { checkPasscode, createAdminToken, isAdminConfigured } from '@/lib/admin-auth';

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { success: false, error: 'Admin login is disabled: ADMIN_PASSCODE is not set on the server.' },
      { status: 503 }
    );
  }

  try {
    const { passcode } = await request.json();

    if (checkPasscode(passcode)) {
      return NextResponse.json({ success: true, token: createAdminToken() });
    }

    return NextResponse.json(
      { success: false, error: 'Invalid admin passcode' },
      { status: 401 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'Authentication failed' },
      { status: 500 }
    );
  }
}
