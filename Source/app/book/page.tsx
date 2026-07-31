import { redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/auth/server-user";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import prisma from "@/utils/db";
import { BookForm } from "./BookForm";
import { unstable_cache } from "next/cache";

const getCachedHospitalAndDoctors = unstable_cache(
  async () => {
    // ponytail: get the default hospital
    const hospital = await prisma.hospital.findFirst();
    
    const doctors = hospital ? (await prisma.user.findMany({
      where: { 
        role: "DOCTOR",
        hospital_id: hospital.id,
        status: "ACTIVE"
      },
      select: { id: true, name: true }
    })).map(d => ({ id: d.id, name: d.name || 'Unnamed Doctor' })) : [];
    
    return { hospital, doctors };
  },
  ['booking-form-doctors'],
  { revalidate: 3600 }
);

export default async function BookAppointmentPage(props: { searchParams?: Promise<{ success?: string, doctor?: string }> }) {
  const user = await getUser();
  if (!user) {
    redirect('/login?callbackUrl=/book');
  }

  // Enforce profile completion
  if (!user.name || !user.mobile_number || !user.gender || !user.age) {
    redirect('/profile?callbackUrl=/book');
  }

  const searchParams = await props.searchParams;
  const isSuccess = searchParams?.success === '1';
  const defaultDoctorId = searchParams?.doctor || '';

  const { doctors } = await getCachedHospitalAndDoctors();

  return (
    <div className="container mx-auto p-8">
      <Card className="max-w-md mx-auto mt-8 border-primary/20">
        <CardHeader>
          <CardTitle className="text-2xl text-primary">Book Appointment</CardTitle>
        </CardHeader>
        <CardContent>
          {isSuccess ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h2 className="text-2xl font-bold text-primary">Appointment Requested!</h2>
              <p className="text-muted-foreground">Your appointment has been successfully requested. Our team will confirm it shortly.</p>
              <p className="text-sm">You can view your appointment status and access future reports in your dashboard.</p>
              <div className="pt-4">
                <Link href="/" className="inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background hover:bg-accent hover:text-accent-foreground">
                  Return to Home
                </Link>
              </div>
            </div>
          ) : (
            <BookForm 
              doctors={doctors} 
              defaultDoctorId={defaultDoctorId} 
              initialName={user.name || ''}
              initialEmail={user.email || ''}
              initialMobile={user.mobile_number || ''}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
