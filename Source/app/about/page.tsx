import { Metadata } from "next";
import prisma from "@/utils/db";

export const metadata: Metadata = {
  title: "About Us | Adikesh Multispeciality Hospital",
  description: "Learn more about Adikesh Multispeciality Hospital's mission, vision, and leadership.",
};

export const revalidate = 3600;

export default async function AboutPage() {
  const leadershipDoctors = await prisma.user.findMany({
    where: {
      role: 'DOCTOR',
      status: 'ACTIVE',
      doctor_profile: {
        is_leadership: true
      }
    },
    include: {
      doctor_profile: true
    }
  });

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">About Adikesh</h1>
          <p className="text-xl text-muted-foreground">
            Delivering excellence in healthcare through compassion and innovation.
          </p>
        </div>

        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Our Mission</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            To bridge the gap between healthcare providers and patients through modern technology, ensuring quick access to medical services, zero wait times, and comprehensive digital records.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Our Vision</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            To provide a seamless, digital-first healthcare experience for patients and an efficient, robust management platform for hospital staff and doctors. We envision a future where healthcare is accessible, transparent, and patient-centric.
          </p>
        </section>

        {leadershipDoctors.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-3xl font-bold">Leadership & Top Specialists</h2>
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              {leadershipDoctors.map(doc => (
                <div key={doc.id} className="p-6 border rounded-xl bg-card">
                  <h3 className="text-xl font-bold">{doc.name}</h3>
                  <p className="text-primary font-medium mb-2">{doc.doctor_profile?.designation || 'Senior Specialist'}</p>
                  <p className="text-muted-foreground text-sm">
                    {doc.doctor_profile?.about_bio || `Providing expert care with ${doc.doctor_profile?.experience_years || 'years'} of experience.`}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
