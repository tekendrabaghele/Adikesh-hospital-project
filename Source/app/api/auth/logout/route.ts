import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { isSameOrigin } from '@/lib/security.mjs';

export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return NextResponse.json(
      { error: 'Invalid request origin' },
      { status: 403 }
    );
  }

  (await cookies()).delete('session');
  (await cookies()).delete('role');
  return NextResponse.redirect(new URL('/login', req.url));
}
