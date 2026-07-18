'use client';

import { useEffect, useState, Suspense, useRef } from 'react';
import { isSignInWithEmailLink, signInWithEmailLink } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

function VerifyLinkHandler() {
  const [status, setStatus] = useState('Verifying your magic link...');
  const [error, setError] = useState('');
  const router = useRouter();
  const hasAttempted = useRef(false);

  useEffect(() => {
    if (hasAttempted.current) return;
    hasAttempted.current = true;

    if (isSignInWithEmailLink(auth, window.location.href)) {
      let email = window.localStorage.getItem('emailForSignIn');
      if (!email) {
        email = window.prompt('Please provide your email for confirmation');
      }

      if (email) {
        signInWithEmailLink(auth, email, window.location.href)
          .then(async (result) => {
            window.localStorage.removeItem('emailForSignIn');
            setStatus('Link verified! Establishing secure session...');

            const idToken = await result.user.getIdToken();

            const res = await fetch('/api/auth/verify-firebase', {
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
      }
    } else {
      setError('Invalid or expired sign-in link.');
    }
  }, []);

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-24 px-4 bg-slate-50 dark:bg-slate-950">
      <Card className="w-full max-w-md glass border-primary/20 shadow-xl">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold">Authenticating</CardTitle>
        </CardHeader>
        <CardContent className="text-center pb-8">
          {error ? (
            <div className="text-red-500">
              <p>{error}</p>
              <button onClick={() => router.push('/login')} className="mt-4 text-primary hover:underline">
                Return to Login
              </button>
            </div>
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
