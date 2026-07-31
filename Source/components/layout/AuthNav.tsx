'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { User } from 'lucide-react';

export function AuthNav() {
  const [authState, setAuthState] = useState<{
    authenticated: boolean;
    user?: { role: string; name?: string };
  } | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        setAuthState(data);
        setLoading(false);
      })
      .catch(() => {
        setAuthState({ authenticated: false });
        setLoading(false);
      });
  }, []);

  // Avoid layout shift by reserving the space or rendering skeleton
  if (loading) {
    return <div className="w-24 h-6 animate-pulse bg-white/10 rounded-md"></div>;
  }

  const getRoleLinks = () => {
    if (!authState?.user) return [];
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

  if (authState?.authenticated) {
    return (
      <div className="flex items-center space-x-3 pl-4 border-l border-white/20">
        <Link href={dashboardLink} className="flex items-center space-x-1 hover:text-white transition group">
          <User className="w-4 h-4 group-hover:scale-110 transition-transform" />
          <span>Dashboard</span>
        </Link>
        <form action="/api/auth/logout" method="POST" className="m-0">
          <button type="submit" className="text-red-400 hover:text-red-300 transition text-xs font-bold uppercase tracking-wider">
            Logout
          </button>
        </form>
      </div>
    );
  }

  // Unauthenticated State (Public Website)
  return (
    <Link href="/login" className="flex items-center space-x-1.5 hover:text-white transition group pl-4 border-l border-white/20">
      <User className="w-4 h-4 group-hover:scale-110 transition-transform" />
      <span>Patient Login</span>
    </Link>
  );
}
