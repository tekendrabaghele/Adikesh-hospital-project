'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { updateProfile } from './actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function ProfileForm({
  initialName,
  initialMobile,
  initialEmail,
  initialGender,
  initialAge,
  callbackUrl,
}: {
  initialName: string;
  initialMobile: string;
  initialEmail: string;
  initialGender: string;
  initialAge: string;
  callbackUrl: string;
}) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const result = await updateProfile(formData);

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push(callbackUrl);
      router.refresh();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</label>
        <Input 
          id="name" 
          name="name" 
          defaultValue={initialName} 
          required 
          placeholder="John Doe"
          className="h-11"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="mobile" className="text-sm font-medium text-gray-700">Mobile Number</label>
        <Input 
          id="mobile" 
          name="mobile" 
          type="tel" 
          defaultValue={initialMobile} 
          required 
          maxLength={10}
          pattern="\d{10}"
          placeholder="9876543210"
          className="h-11"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address (Optional)</label>
        <Input 
          id="email" 
          name="email" 
          type="email" 
          defaultValue={initialEmail} 
          placeholder="your.email@example.com"
          className="h-11"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="gender" className="text-sm font-medium text-gray-700">Gender</label>
          <select 
            id="gender" 
            name="gender" 
            required
            defaultValue={initialGender}
            className="flex h-11 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="age" className="text-sm font-medium text-gray-700">Age</label>
          <Input 
            id="age" 
            name="age" 
            type="number" 
            min="0" 
            max="150"
            defaultValue={initialAge} 
            required 
            placeholder="e.g. 25"
            className="h-11"
          />
        </div>
      </div>

      {error && <p className="text-sm text-red-500 font-medium">{error}</p>}

      <Button type="submit" disabled={loading} className="w-full h-11">
        {loading ? 'Saving...' : 'Save & Continue'}
      </Button>
    </form>
  );
}
