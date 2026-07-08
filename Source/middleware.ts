import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from '@/utils/auth/jwt';
import { UserRole } from '@/types/auth';

const publicRoutes = ['/login', '/', '/about', '/contact'];
const authRoutes = ['/api/auth/login', '/api/auth/otp/send', '/api/auth/otp/verify', '/api/auth/refresh', '/api/auth/logout'];

// Role-based route mappings
const roleRoutes: Record<UserRole, string[]> = {
  SUPER_ADMIN: ['/admin', '/dashboard'],
  HOSPITAL_ADMIN: ['/admin', '/dashboard'],
  DOCTOR: ['/doctor', '/dashboard'],
  RECEPTIONIST: ['/reception', '/dashboard'],
  NURSE: ['/nurse', '/dashboard'],
  LAB_TECHNICIAN: ['/lab', '/dashboard'],
  PHARMACIST: ['/pharmacy', '/dashboard'],
  ACCOUNTANT: ['/finance', '/dashboard'],
  PATIENT: ['/patient', '/dashboard'],
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes and static assets
  if (
    publicRoutes.includes(pathname) ||
    authRoutes.includes(pathname) ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.startsWith('/public')
  ) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get('accessToken')?.value;

  if (!accessToken) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  const payload = await verifyToken(accessToken);

  if (!payload) {
    // Access token invalid/expired. Let the client handle refreshing or redirect to login.
    const response = NextResponse.redirect(new URL('/login', request.url));
    response.cookies.delete('accessToken');
    return response;
  }

  // RBAC validation
  const userRole = payload.role as UserRole;
  const allowedPaths = roleRoutes[userRole] || [];

  const hasAccess = allowedPaths.some(path => pathname.startsWith(path));

  if (!hasAccess && pathname !== '/dashboard') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
