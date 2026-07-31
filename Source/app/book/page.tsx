import { redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/auth/server-user";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import prisma from "@/utils/db";
import { BookForm } from "./BookForm";
import { unstable_cache } from "next/cache";
import { CheckCircle2, CalendarPlus } from "lucide-react";

const getCachedHospitalAndDoctors = unstable_cache(
  async () => {
    const hospital = await prisma.hospital.findFirst();
    
    const doctors = hospital ? await prisma.user.findMany({
      where: { 
        role: "DOCTOR",
        hospital_id: hospital.id,
        status: "ACTIVE"
      },
      select: { 
        id: true, 
        name: true,
        doctor_profile: {
          select: {
            speciality: true,
            designation: true,
            image_url: true,
          }
        }
      }
    }) : [];
    
    return { hospital, doctors };
  },
  ['booking-form-doctors-v2'],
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
    <div className="min-h-screen bg-gray-50/50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight flex items-center justify-center">
             <CalendarPlus className="w-8 h-8 mr-3 text-[#059669]"/> Book OPD Consultation
          </h1>
          <p className="text-gray-500 mt-3">Follow the simple steps to confirm your appointment with our specialists.</p>
        </div>

        <Card className="rounded-[2rem] border-0 shadow-2xl bg-white overflow-hidden">
          <CardContent className="p-0">
            {isSuccess ? (
              <div className="text-center py-24 px-8 space-y-6">
                <div className="w-24 h-24 bg-green-50 text-[#059669] rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900">Appointment Confirmed!</h2>
                <p className="text-gray-500 max-w-md mx-auto leading-relaxed">Your OPD consultation slot has been successfully booked. Our team will send an SMS with the token details shortly.</p>
                <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/patient/dashboard">
                    <Button className="bg-[#059669] hover:bg-[#047857] text-white font-bold h-12 px-8 rounded-xl shadow-md w-full sm:w-auto">
                      View Dashboard
                    </Button>
                  </Link>
                  <Link href="/">
                    <Button variant="outline" className="h-12 px-8 rounded-xl font-bold w-full sm:w-auto">
                      Return Home
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <BookForm 
                doctors={doctors.map(d => ({
                  id: d.id,
                  name: d.name || 'Unnamed Doctor',
                  speciality: d.doctor_profile?.speciality || 'Specialist',
                  image_url: d.doctor_profile?.image_url || null,
                  fee: 850
                }))} 
                defaultDoctorId={defaultDoctorId} 
                initialName={user.name || ''}
                initialEmail={user.email || ''}
                initialMobile={user.mobile_number || ''}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
