'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export function AuthNav() {
  const [authState, setAuthState] = useState<{
    authenticated: boolean;
    user?: { role: string };
  } | null>(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        setAuthState(data);
      })
      .catch(() => {
        setAuthState({ authenticated: false });
      });
  }, []);

  // Avoid layout shift by reserving the space or rendering nothing initially
  if (!authState || !authState.authenticated) {
    return null;
  }

  const getRoleLinks = () => {
    if (!authState.user) return [];
    switch (authState.user.role) {
      case 'PATIENT':
        return [
          { href: '/patient/dashboard', label: 'Dashboard' },
          { href: '/book', label: 'Book Appointment' },
          { href: '/patient/reports', label: 'My Reports' },
        ];
      case 'DOCTOR':
        return [{ href: '/doctor/dashboard', label: 'Dashboard' }];
      case 'RECEPTIONIST':
        return [{ href: '/receptionist/dashboard', label: 'Dashboard' }];
      case 'LAB_TECH':
        return [{ href: '/lab/dashboard', label: 'Dashboard' }];
      case 'ADMIN':
        return [{ href: '/admin/dashboard', label: 'Dashboard' }];
      default:
        return [];
    }
  };

  const dashboardLink = getRoleLinks()[0]?.href || '/';

  return (
    <div className="flex items-center space-x-3 pl-4 border-l border-white/20">
      <Link href={dashboardLink} className="text-primary hover:text-white transition">
        Dashboard
      </Link>
      <form action="/api/auth/logout" method="POST" className="m-0">
        <button type="submit" className="text-destructive hover:text-red-400 transition">
          Logout
        </button>
      </form>
    </div>
  );
}
