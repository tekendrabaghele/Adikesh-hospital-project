'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { auth } from '@/lib/firebase/config';
import { isStrongPassword } from '@/lib/security.mjs';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { pageWrapper, cardForm } from '@/lib/ui';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (
      !formData.name ||
      !formData.mobile ||
      !formData.email ||
      !formData.password
    ) {
      setError('Please fill out all fields.');
      return;
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!isStrongPassword(formData.password)) {
      setError(
        'Use at least 12 characters with upper- and lowercase letters, a number, and a symbol.'
      );
      return;
    }

    setLoading(true);
    try {
      // 1. Create user in Firebase
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const user = userCredential.user;

      // 2. The server verifies the Firebase token before creating the patient profile.
      const idToken = await user.getIdToken();
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idToken,
          name: formData.name,
          mobile_number: formData.mobile,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // Automatically log them in by verifying the token
        const verifyRes = await fetch('/api/auth/verify-firebase', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ idToken }),
        });

        if (verifyRes.ok) {
          window.location.href = '/patient/dashboard';
        } else {
          router.push('/login');
        }
      } else {
        setError(data.error || 'Failed to save profile in database.');
        // We should probably delete the firebase user here to rollback, but keeping it simple for now.
      }
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/email-already-in-use') {
        setError('This email is already in use.');
      } else if (err.code === 'auth/weak-password') {
        setError('Password should be at least 6 characters.');
      } else {
        setError(err.message || 'Failed to register.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={pageWrapper}>
      <Card className={cardForm}>
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-2xl font-bold">
            Patient Registration
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Create an account to book appointments and view reports.
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="reg-name" className="text-sm font-medium">Full Name</label>
              <Input
                id="reg-name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="reg-mobile" className="text-sm font-medium">Mobile Number</label>
              <Input
                id="reg-mobile"
                type="tel"
                placeholder="9876543210"
                maxLength={10}
                value={formData.mobile}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    mobile: e.target.value.replace(/\D/g, ''),
                  })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="reg-email" className="text-sm font-medium">Email Address</label>
              <Input
                id="reg-email"
                type="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="reg-password" className="text-sm font-medium">Password</label>
              <Input
                id="reg-password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                required
                minLength={12}
              />
            </div>

            {error && <p className="text-sm text-destructive mt-1">{error}</p>}

            <Button
              type="submit"
              className="w-full h-11 text-lg mt-4"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Register'}
            </Button>

            <div className="text-center mt-4">
              <p className="text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link href="/login" className="text-primary hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
