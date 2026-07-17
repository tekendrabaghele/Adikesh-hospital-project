import { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HeartPulse, Brain, Bone, Baby, Stethoscope, Eye } from "lucide-react";

export const metadata: Metadata = {
  title: "Departments | Adikesh Multispeciality Hospital",
  description: "Explore our centers of excellence.",
};

const DEPARTMENTS = [
  { name: "Cardiology", desc: "Heart care, diagnostics, and surgical interventions.", icon: HeartPulse, color: "text-red-500" },
  { name: "Neurology", desc: "Brain, spine, and nervous system disorders.", icon: Brain, color: "text-blue-500" },
  { name: "Orthopedics", desc: "Joint replacements, sports injuries, and trauma.", icon: Bone, color: "text-green-500" },
  { name: "Pediatrics", desc: "Comprehensive care for infants, children, and adolescents.", icon: Baby, color: "text-yellow-500" },
  { name: "General Medicine", desc: "Primary care, health checkups, and preventive medicine.", icon: Stethoscope, color: "text-emerald-500" },
  { name: "Ophthalmology", desc: "Eye care, vision correction, and cataract surgeries.", icon: Eye, color: "text-indigo-500" },
];

export default function DepartmentsPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">Centers of Excellence</h1>
        <p className="text-xl text-muted-foreground">Comprehensive care across all major medical specialties.</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEPARTMENTS.map((dept, idx) => {
          const Icon = dept.icon;
          return (
            <Card key={idx} className="glass hover:-translate-y-1 transition-transform">
              <CardHeader>
                <div className={`p-4 bg-background rounded-full w-16 h-16 flex items-center justify-center shadow-sm mb-4 ${dept.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl">{dept.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{dept.desc}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  );
}
