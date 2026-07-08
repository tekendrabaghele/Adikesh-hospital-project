'use client';

import React, { createContext, useState, useEffect } from 'react';
import { UserRole } from '@/types/auth';

interface AuthUser {
  id: string;
  role: UserRole;
  hospitalId?: string | null;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (data: AuthUser) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // In a real app, you might want to fetch the current user profile here
    // using the HTTP-only cookie to validate session on mount
    setIsLoading(false);
  }, []);

  const login = (data: AuthUser) => {
    setUser(data);
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
      window.location.href = '/login';
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
