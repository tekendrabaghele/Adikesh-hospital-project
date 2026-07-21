import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const publicRoutes = new Set([
  '/',
  '/about',
  '/book',
  '/contact',
  '/departments',
  '/doctors',
  '/login',
  '/register',
  '/reset-password',
  '/services',
]);
const publicAuthRoutes = new Set([
  '/api/auth/logout',
  '/api/auth/register',
  '/api/auth/verify-firebase',
  '/api/test-compression',
  '/api/search',
]);
const dashboardByRole: Record<string, string> = {
  ADMIN: '/admin/dashboard',
  DOCTOR: '/doctor/dashboard',
  LAB_TECH: '/lab/dashboard',
  PATIENT: '/patient/dashboard',
  RECEPTIONIST: '/receptionist/dashboard',
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (publicRoutes.has(pathname) || publicAuthRoutes.has(pathname)) {
    return NextResponse.next();
  }

  if (!request.cookies.get('session')?.value) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (pathname === '/dashboard') {
    const dashboard = dashboardByRole[request.cookies.get('role')?.value ?? ''];
    return NextResponse.redirect(new URL(dashboard ?? '/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
