'use client';

import { useEffect, useState, Suspense, useRef } from 'react';
import { isSignInWithEmailLink, signInWithEmailLink } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { pageWrapper, cardForm } from '@/lib/ui';

function VerifyLinkHandler() {
  const [status, setStatus] = useState('Verifying your magic link...');
  const [error, setError] = useState('');
  const [needsEmail, setNeedsEmail] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const router = useRouter();
  const hasAttempted = useRef(false);

  const processSignIn = (email: string) => {
    setNeedsEmail(false);
    setStatus('Link verified! Establishing secure session...');
    
    signInWithEmailLink(auth, email, window.location.href)
      .then(async (result) => {
        window.localStorage.removeItem('emailForSignIn');
        const idToken = await result.user.getIdToken();

        const res = await window.fetch('/api/auth/verify-firebase', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken }),
        });

        const data = await res.json();

        if (res.ok) {
          window.location.href = data.redirect || '/patient/dashboard';
        } else {
          setError(data.error || 'Failed to create secure session');
        }
      })
      .catch((err) => {
        setError(err.message || 'Failed to sign in with this link.');
      });
  };

  useEffect(() => {
    if (hasAttempted.current) return;
    hasAttempted.current = true;

    if (isSignInWithEmailLink(auth, window.location.href)) {
      const storedEmail = window.localStorage.getItem('emailForSignIn');
      if (!storedEmail) {
        queueMicrotask(() => {
          setNeedsEmail(true);
          setStatus('Please confirm your email address');
        });
      } else {
        queueMicrotask(() => processSignIn(storedEmail));
      }
    } else {
      queueMicrotask(() => {
        setError('Invalid or expired sign-in link.');
      });
    }
  }, []);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) {
      processSignIn(emailInput);
    }
  };

  return (
    <div className={pageWrapper}>
      <Card className={cardForm}>
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold">Authenticating</CardTitle>
        </CardHeader>
        <CardContent className="text-center pb-8">
          {error ? (
            <div className="text-destructive">
              <p>{error}</p>
              <button type="button" onClick={() => router.push('/login')} className="mt-4 text-primary hover:underline">
                Return to Login
              </button>
            </div>
          ) : needsEmail ? (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <p className="text-sm text-muted-foreground">{status}</p>
              <input 
                type="email" 
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="name@example.com"
                required
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button type="submit" className="w-full bg-primary text-primary-foreground py-2 rounded-md hover:bg-primary/90 transition-colors">
                Confirm Email
              </button>
            </form>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-muted-foreground">{status}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <VerifyLinkHandler />
    </Suspense>
  );
}
