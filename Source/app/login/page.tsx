'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { auth } from '@/lib/firebase/config';
import { signInWithPopup, GoogleAuthProvider, FacebookAuthProvider, signInWithEmailAndPassword } from 'firebase/auth';
import { AnimatedPatientIllustration } from '@/components/ui/AnimatedPatientIllustration';
import { Eye, EyeOff } from 'lucide-react';

export default function PatientLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const errorParam = searchParams.get('error');
    if (errorParam === 'unauthorized') {
      setTimeout(() => {
        setError('You must be logged in to access that page.');
      }, 0);
    }
  }, [searchParams]);

  const handleOAuthLogin = async (provider: GoogleAuthProvider | FacebookAuthProvider) => {
    setError('');
    setLoading(true);
    try {
      const userCredential = await signInWithPopup(auth, provider);
      const idToken = await userCredential.user.getIdToken();
      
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
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to sign in with provider.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
      const idToken = await userCredential.user.getIdToken();
      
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
    } catch (err: any) {
      setError('Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-[#FDFDFD]">
      {/* Left Column: Illustration */}
      <div className="hidden lg:flex w-1/2 items-center justify-center p-12 bg-[#F9FAFB]">
        <AnimatedPatientIllustration />
      </div>

      {/* Right Column: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-[440px] space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
              Welcome Back!
            </h1>
            <p className="text-gray-500 font-medium">
              Get Sign In to your account
            </p>
          </div>

          {/* Social Logins */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-400">Sign In With...</p>
            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant="outline" 
                className="h-12 border-gray-200 hover:bg-gray-50 text-gray-700 font-medium transition-all"
                onClick={() => handleOAuthLogin(new GoogleAuthProvider())}
                disabled={loading}
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Google
              </Button>
              <Button 
                variant="outline" 
                className="h-12 border-gray-200 hover:bg-gray-50 text-gray-700 font-medium transition-all"
                onClick={() => handleOAuthLogin(new FacebookAuthProvider())}
                disabled={loading}
              >
                <svg className="w-5 h-5 mr-2 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </Button>
            </div>
          </div>

          {/* Divider */}
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink-0 mx-4 text-gray-400 text-sm font-medium">Or</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          {/* Email/Password Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-5">
              
              {/* Email */}
              <div className="space-y-1.5 group">
                <label className="text-sm font-semibold text-gray-600 transition-colors group-focus-within:text-primary">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="Enter Email Address"
                  className="h-12 bg-white border-gray-200 text-gray-900 placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary transition-all rounded-lg"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              {/* Password */}
              <div className="space-y-1.5 group">
                <label className="text-sm font-semibold text-gray-600 transition-colors group-focus-within:text-primary">
                  Password
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    className="h-12 bg-white border-gray-200 text-gray-900 placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary transition-all rounded-lg pr-12"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link href="/reset-password" className="text-sm font-bold text-gray-900 hover:text-primary transition-colors">
                Forgot Password ?
              </Link>
            </div>

            {error && <p className="text-sm text-red-500 text-center font-medium bg-red-50 p-2 rounded-md">{error}</p>}

            {/* Checkbox */}
            <div className="flex items-center justify-center space-x-2 py-2">
              <input type="checkbox" id="terms" required className="h-4 w-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900 cursor-pointer" />
              <label htmlFor="terms" className="text-sm font-medium text-gray-500 leading-none cursor-pointer">
                I agree to <span className="font-bold text-gray-900 hover:underline">terms & conditions</span>
              </label>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full h-14 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-lg shadow-sm hover:shadow transition-all duration-300"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          {/* Footer */}
          <p className="text-center text-sm font-medium text-gray-500 pt-4">
            Don&apos;t have an account ?{' '}
            <Link href="/register" className="font-bold text-gray-900 hover:text-primary transition-colors">
              Create account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
