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
      select: { id: true, name: true, created_at: true },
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
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctors.map((doc) => (
          <Card key={doc.id} className="overflow-hidden hover:border-primary/50 transition-colors">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="text-2xl font-bold bg-primary/10 w-16 h-16 flex items-center justify-center rounded-full text-primary uppercase">
                {doc.name.substring(0, 2)}
              </div>
              <div>
                <CardTitle className="text-xl">Dr. {doc.name}</CardTitle>
                <p className="text-sm font-medium text-primary mt-1">Specialist</p>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Joined: {new Date(doc.created_at).getFullYear()}</p>
              <a href={`/book?doctor=${doc.id}`} className="inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground shadow hover:bg-primary/90">
                Book Appointment
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
