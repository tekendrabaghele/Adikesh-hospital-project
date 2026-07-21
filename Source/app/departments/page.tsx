import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stethoscope } from "lucide-react";
import prisma from "@/utils/db";
import { unstable_cache } from "next/cache";

export const metadata: Metadata = {
  title: "Departments | Adikesh Multispeciality Hospital",
  description: "Explore our centers of excellence.",
};

export const revalidate = 3600; // Revalidate every hour

const getCachedDepartments = unstable_cache(
  async () => {
    return prisma.department.findMany({
      orderBy: { name: 'asc' },
    });
  },
  ['departments-page', 'en'],
  { revalidate: 3600 }
);

export default async function DepartmentsPage() {
  const departments = await getCachedDepartments();

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">Centers of Excellence</h1>
        <p className="text-xl text-muted-foreground">Comprehensive care across all major medical specialties.</p>
      </div>
      
      {departments.length === 0 ? (
        <div className="text-center text-muted-foreground py-12">
          <p>No departments listed yet. Check back soon.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <Card key={dept.id} className="hover:-translate-y-1 transition-transform">
              <CardHeader>
                <div className="p-4 bg-background rounded-full w-16 h-16 flex items-center justify-center shadow-sm mb-4 text-primary">
                  <Stethoscope className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl">{dept.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{dept.description || 'Dedicated to providing exceptional care.'}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
