import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "lucide-react";
import prisma from "@/utils/db";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { unstable_cache } from "next/cache";

export const metadata: Metadata = {
  title: "Services & Pricing | Adikesh Multispeciality Hospital",
  description: "Comprehensive medical services and transparent pricing.",
};

export const revalidate = 3600;

const getCachedServices = unstable_cache(
  async () => {
    return prisma.service.findMany({
      orderBy: { name: 'asc' },
    });
  },
  ['services-page', 'en'],
  { revalidate: 3600 }
);

export default async function ServicesPage() {
  const services = await getCachedServices();

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">Our Services</h1>
        <p className="text-xl text-muted-foreground">State-of-the-art medical procedures and transparent pricing.</p>
      </div>
      
      {services.length === 0 ? (
        <div className="text-center text-muted-foreground py-12">
          <p>No services listed yet. Check back soon.</p>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto space-y-4">
          {services.map((service) => (
            <Card key={service.id} className="hover:bg-background/80 transition-colors">
              <CardContent className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-full text-primary mt-1">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{service.name}</h3>
                    <p className="text-muted-foreground mt-1">{service.description || 'Medical service'}</p>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-2xl font-extrabold text-primary">₹{service.price}</p>
                  <Link href="/book" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-8 px-3 text-xs mt-2">
                    Book Now
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
