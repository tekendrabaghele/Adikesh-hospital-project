import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Our Doctors | Adikesh Multispeciality Hospital",
  description: "Find and book appointments with top specialists.",
};

const DOCTORS = [
  { name: "Dr. Arvind Rao", specialty: "Cardiologist", experience: "15 Years", image: "👨‍⚕️" },
  { name: "Dr. Sunita Menon", specialty: "Neurologist", experience: "12 Years", image: "👩‍⚕️" },
  { name: "Dr. Rajeev Singh", specialty: "Orthopedic", experience: "20 Years", image: "👨‍⚕️" },
  { name: "Dr. Priya Desai", specialty: "Pediatrician", experience: "10 Years", image: "👩‍⚕️" },
  { name: "Dr. Amit Patel", specialty: "Dermatologist", experience: "8 Years", image: "👨‍⚕️" },
  { name: "Dr. Kavita Nair", specialty: "Oncologist", experience: "18 Years", image: "👩‍⚕️" },
];

export default function DoctorsPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">Our Specialists</h1>
        <p className="text-xl text-muted-foreground">Expert care from experienced professionals.</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DOCTORS.map((doc, idx) => (
          <Card key={idx} className="glass overflow-hidden hover:border-primary/50 transition-colors">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="text-4xl bg-primary/10 p-4 rounded-full">{doc.image}</div>
              <div>
                <CardTitle className="text-xl">{doc.name}</CardTitle>
                <p className="text-sm font-medium text-primary mt-1">{doc.specialty}</p>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Experience: {doc.experience}</p>
              <a href={`/book?doctor=${idx}`} className="inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground shadow hover:bg-primary/90">
                Book Appointment
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
