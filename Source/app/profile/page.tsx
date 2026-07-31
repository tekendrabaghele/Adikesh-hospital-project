import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth/server-user';
import { ProfileForm } from './ProfileForm';

export const metadata = {
  title: 'Complete Profile | Adikesh Hospital',
};

export default async function ProfilePage(props: { searchParams?: Promise<{ callbackUrl?: string }> }) {
  const user = await getUser();
  if (!user) {
    redirect('/login?callbackUrl=/profile');
  }

  const searchParams = await props.searchParams;
  const callbackUrl = searchParams?.callbackUrl || '/patient/dashboard';

  // If they already have all 4 required fields, redirect to callback
  if (user.name && user.mobile_number && user.gender && user.age !== null) {
    redirect(callbackUrl);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Complete Your Profile</h1>
          <p className="text-gray-500 mt-2 text-sm">
            Please provide your details before continuing to book your appointment.
          </p>
        </div>
        
        <ProfileForm 
          initialName={user.name || ''} 
          initialMobile={user.mobile_number || ''}
          initialEmail={user.email || ''}
          initialGender={user.gender || ''}
          initialAge={user.age?.toString() || ''}
          callbackUrl={callbackUrl}
        />
      </div>
    </div>
  );
}
