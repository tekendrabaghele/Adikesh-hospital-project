'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Mail, Lock, User, ShieldAlert } from 'lucide-react';
import { auth } from '@/lib/firebase/config';
import { signInWithEmailAndPassword, sendSignInLinkToEmail } from 'firebase/auth';

export default function LoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState<'staff' | 'patient'>('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (tab === 'staff' && (!email || !password)) {
      setError('Please enter both email and password.');
      return;
    }
    if (tab === 'patient' && !email) {
      setError('Please enter your email.');
      return;
    }

    setLoading(true);
    try {
      if (tab === 'staff') {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        const idToken = await user.getIdToken();
        const res = await fetch('/api/auth/verify-firebase', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken }),
        });
        const data = await res.json();
        if (res.ok) {
          window.location.href = data.redirect || '/dashboard';
        } else {
          setError(data.error || 'Failed to create secure session');
        }
      } else {
        // ponytail: patient passwordless email link
        const actionCodeSettings = {
          url: `${window.location.origin}/verify`,
          handleCodeInApp: true,
        };
        await sendSignInLinkToEmail(auth, email, actionCodeSettings);
        window.localStorage.setItem('emailForSignIn', email);
        setSuccess('A magic sign-in link has been sent to your email! Please check your inbox and spam folders.');
      }
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/invalid-credential') {
        setError('Invalid email or password.');
      } else {
        setError(err.message || 'Failed to log in.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-24 px-4 bg-slate-50 dark:bg-slate-950">
      <Card className="w-full max-w-md glass border-primary/20 shadow-xl">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold">Universal Portal</CardTitle>
          <p className="text-sm text-muted-foreground">
            {tab === 'staff' ? 'Sign in with your Email and Password' : 'Enter your email to receive a secure link'}
          </p>
        </CardHeader>
        <CardContent>
          
          <div className="flex rounded-lg bg-muted p-1 mb-6">
            <button
              onClick={() => setTab('patient')}
              className={`flex-1 flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-all ${tab === 'patient' ? 'bg-background shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <User className="h-4 w-4" /> Patient
            </button>
            <button
              onClick={() => setTab('staff')}
              className={`flex-1 flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-all ${tab === 'staff' ? 'bg-background shadow text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <ShieldAlert className="h-4 w-4" /> Staff
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="name@example.com"
                    className="pl-9"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              {tab === 'staff' && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Password</label>
                    <Link
                      href="/reset-password"
                      className="text-xs text-primary hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="password"
                      placeholder="••••••••"
                      className="pl-9"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
              {success && (
                <div className="p-3 bg-green-100 text-green-700 rounded-md text-sm border border-green-200">
                  {success}
                </div>
              )}
            </div>

            <Button
              type="submit"
              className="w-full h-11 text-lg"
              disabled={loading}
            >
              {loading ? 'Please wait...' : tab === 'staff' ? 'Sign In' : 'Send Magic Link'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
