'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatedPatientIllustration } from '@/components/ui/AnimatedPatientIllustration';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Mail, CheckCircle2 } from 'lucide-react';
import { auth } from '@/lib/firebase/config';
import { sendPasswordResetEmail } from 'firebase/auth';

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to send reset email.');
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
          <div className="space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              {success ? <CheckCircle2 className="w-8 h-8 text-primary" /> : <Mail className="w-8 h-8 text-primary" />}
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
              Reset Password
            </h1>
            <p className="text-gray-500 font-medium">
              {success 
                ? "Check your email for a link to reset your password. If it doesn't appear, check your spam folder." 
                : "Enter your email address and we'll send you a link to reset your password."}
            </p>
          </div>

          {!success && (
            <form onSubmit={handleReset} className="space-y-6">
              <div className="space-y-1.5 group">
                <label className="text-sm font-semibold text-gray-600 transition-colors group-focus-within:text-primary">
                  Email Address
                </label>
                <Input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="h-12 bg-white border-gray-200 text-gray-900 placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary transition-all rounded-lg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {error && <p className="text-sm text-red-500 font-medium bg-red-50 p-2 rounded-md">{error}</p>}
              
              <Button 
                type="submit" 
                className="w-full h-14 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-lg shadow-sm hover:shadow transition-all duration-300"
                disabled={loading}
              >
                {loading ? 'Sending Link...' : 'Send Reset Link'}
              </Button>
            </form>
          )}

          <div className="pt-4">
            <Link href="/login" className="text-sm font-bold text-gray-900 hover:text-primary transition-colors flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              Back to Sign In
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
