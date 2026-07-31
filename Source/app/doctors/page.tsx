import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import prisma from "@/utils/db";
import { unstable_cache } from "next/cache";

export const metadata: Metadata = {
  title: "Our Doctors | Adikesh Multispeciality Hospital",
  description: "Find and book appointments with top specialists.",
};

export const revalidate = 3600;

const getCachedDoctors = unstable_cache(
  async () => {
    return prisma.user.findMany({
      where: { role: 'DOCTOR', status: 'ACTIVE' },
      select: { 
        id: true, 
        name: true, 
        created_at: true,
        doctor_profile: {
          select: {
            image_url: true,
            designation: true,
            speciality: true,
            experience_years: true,
            languages_spoken: true
          }
        }
      },
      orderBy: { created_at: 'desc' }
    });
  },
  ['doctors-page', 'en'],
  { revalidate: 3600 }
);

export default async function DoctorsPage() {
  const doctors = await getCachedDoctors();

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">Our Specialists</h1>
        <p className="text-xl text-muted-foreground">Expert care from experienced professionals.</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {doctors.map((doc) => (
          <Card key={doc.id} className="overflow-hidden hover:border-primary/50 transition-colors shadow-sm hover:shadow-md flex flex-col h-full">
            <CardHeader className="flex flex-row items-center gap-4 border-b bg-muted/20">
              {doc.doctor_profile?.image_url ? (
                <img src={doc.doctor_profile.image_url} alt={doc.name || 'Doctor'} className="w-16 h-16 rounded-full object-cover border-2 border-primary/20" />
              ) : (
                <div className="text-2xl font-bold bg-primary/10 w-16 h-16 flex items-center justify-center rounded-full text-primary uppercase border-2 border-primary/20 shrink-0">
                  {(doc.name || 'DR').substring(0, 2)}
                </div>
              )}
              <div>
                <CardTitle className="text-xl">Dr. {doc.name || 'Unnamed'}</CardTitle>
                <p className="text-sm font-semibold text-muted-foreground mt-1 line-clamp-1">
                  {doc.doctor_profile?.designation || 'Consultant'}
                </p>
              </div>
            </CardHeader>
            <CardContent className="pt-6 flex-grow flex flex-col justify-between space-y-6">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Speciality</span>
                  <span className="font-medium text-right">{doc.doctor_profile?.speciality || 'General'}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Experience</span>
                  <span className="font-medium text-right">{doc.doctor_profile?.experience_years ? `${doc.doctor_profile.experience_years} Years` : 'N/A'}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-muted-foreground">Languages</span>
                  <span className="font-medium text-right line-clamp-1 max-w-[150px]" title={doc.doctor_profile?.languages_spoken || 'English'}>
                    {doc.doctor_profile?.languages_spoken || 'English'}
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 pt-2">
                <a href={`/doctors/${doc.id}`} className="inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground">
                  View Profile
                </a>
                <a href={`/book?doctor=${doc.id}`} className="inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground shadow hover:bg-primary/90">
                  Book Visit
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
