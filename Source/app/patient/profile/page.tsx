import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth/server-user';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import prisma from '@/utils/db';
import { ClientForm } from '@/components/ClientForm';
import { updateProfile } from './actions';
import Link from 'next/link';

export default async function PatientProfilePage() {
  const user = await getUser();

  if (!user || user.role !== 'PATIENT') {
    redirect('/login');
  }

  const profile = await prisma.user.findUnique({
    where: { id: user.id },
  });

  if (!profile) {
    redirect('/login');
  }

  return (
    <div className="container mx-auto p-8 space-y-8 max-w-2xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary">My Profile</h1>
          <p className="text-muted-foreground">Manage your personal information</p>
        </div>
        <Link href="/patient/dashboard" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
          Back to Dashboard
        </Link>
      </div>

      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle>Personal Details</CardTitle>
        </CardHeader>
        <CardContent>
          <ClientForm action={updateProfile} successMessage="Profile updated successfully">
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="profile-name" className="text-sm font-medium">Full Name</label>
                <Input id="profile-name" name="name" defaultValue={profile.name} required />
              </div>
              <div className="space-y-2">
                <label htmlFor="profile-mobile" className="text-sm font-medium">Mobile Number</label>
                <Input id="profile-mobile" name="mobile_number" defaultValue={profile.mobile_number} required />
              </div>
              <div className="space-y-2 opacity-60">
                <label htmlFor="profile-email" className="text-sm font-medium">Email (Read Only)</label>
                <Input id="profile-email" name="email" value={profile.email || ''} readOnly />
                <p className="text-xs text-muted-foreground">Email changes require admin assistance.</p>
              </div>
              <Button type="submit" className="w-full mt-4">Save Changes</Button>
            </div>
          </ClientForm>
        </CardContent>
      </Card>
    </div>
  );
}
