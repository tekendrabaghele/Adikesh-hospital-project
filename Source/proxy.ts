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
  '/staff/login',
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
  const hasSession = !!request.cookies.get('session')?.value;

  // 1. Redirect logged-in users away from auth pages
  if (hasSession && (pathname === '/login' || pathname === '/register')) {
    const dashboard = dashboardByRole[request.cookies.get('role')?.value ?? ''] ?? '/login';
    return NextResponse.redirect(new URL(dashboard, request.url));
  }

  // 2. Allow access to public routes
  if (publicRoutes.has(pathname) || publicAuthRoutes.has(pathname)) {
    return NextResponse.next();
  }

  // 3. Protect all other routes (requires session)
  if (!hasSession) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 4. Handle generic /dashboard redirect
  if (pathname === '/dashboard') {
    const dashboard = dashboardByRole[request.cookies.get('role')?.value ?? ''] ?? '/login';
    return NextResponse.redirect(new URL(dashboard, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
