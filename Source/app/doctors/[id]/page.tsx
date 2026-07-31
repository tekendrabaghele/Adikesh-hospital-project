import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import prisma from "@/utils/db";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Stethoscope, GraduationCap, MapPin, Languages, Award, BookOpen, Activity } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const doctor = await prisma.user.findUnique({
    where: { id, role: 'DOCTOR' },
    include: { doctor_profile: true }
  });
  
  if (!doctor) return { title: 'Doctor Not Found' };
  
  return {
    title: `Dr. ${doctor.name} - ${doctor.doctor_profile?.speciality || 'Specialist'} | Adikesh Multispeciality Hospital`,
    description: doctor.doctor_profile?.about_bio || `Book an appointment with Dr. ${doctor.name}`,
  };
}

export default async function DoctorProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const doctor = await prisma.user.findUnique({
    where: { id, role: 'DOCTOR' },
    include: { doctor_profile: true }
  });

  if (!doctor || !doctor.doctor_profile) {
    notFound();
  }

  const profile = doctor.doctor_profile;

  return (
    <div className="container mx-auto px-4 py-12 md:py-24">
      {/* Hero Section */}
      <div className="bg-muted/30 rounded-3xl overflow-hidden border border-border/50 shadow-sm mb-12">
        <div className="flex flex-col md:flex-row p-8 md:p-12 gap-8 items-center md:items-start">
          {/* Image */}
          <div className="shrink-0">
            {profile.image_url ? (
              <img 
                src={profile.image_url} 
                alt={doctor.name || 'Doctor'} 
                className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-primary/20 shadow-lg"
              />
            ) : (
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-primary/10 flex items-center justify-center text-primary border-4 border-primary/20 shadow-lg">
                <span className="text-6xl font-bold uppercase">{(doctor.name || 'DR').substring(0,2)}</span>
              </div>
            )}
          </div>
          
          {/* Main Info */}
          <div className="flex-1 text-center md:text-left space-y-4">
            <h1 className="text-3xl md:text-5xl font-bold text-primary">Dr. {doctor.name || 'Unnamed'}</h1>
            
            <div className="text-xl font-medium text-foreground/80">
              {profile.designation} {profile.speciality && <span className="text-primary px-2">•</span>} {profile.speciality}
            </div>
            
            {profile.qualifications && (
              <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground font-medium">
                <GraduationCap className="w-5 h-5" />
                <span>{profile.qualifications}</span>
              </div>
            )}
            
            <div className="flex flex-wrap gap-6 justify-center md:justify-start pt-4 text-sm font-medium">
              {profile.experience_years && (
                <div className="flex items-center gap-2 bg-background px-4 py-2 rounded-full shadow-sm border border-border/50">
                  <Activity className="w-4 h-4 text-primary" />
                  <span>{profile.experience_years} Years Experience</span>
                </div>
              )}
              {profile.location_branch && (
                <div className="flex items-center gap-2 bg-background px-4 py-2 rounded-full shadow-sm border border-border/50">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{profile.location_branch}</span>
                </div>
              )}
              {profile.languages_spoken && (
                <div className="flex items-center gap-2 bg-background px-4 py-2 rounded-full shadow-sm border border-border/50">
                  <Languages className="w-4 h-4 text-primary" />
                  <span>{profile.languages_spoken}</span>
                </div>
              )}
            </div>
            
            <div className="pt-6 flex flex-wrap gap-4 justify-center md:justify-start">
              <Link href={`/book?doctor=${doctor.id}`} className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-lg px-8 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-primary text-primary-foreground shadow-md hover:bg-primary/90 hover:-translate-y-1 transform duration-200">
                Book Appointment
              </Link>
              <Link href="/doctors" className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-lg px-8 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring bg-background border shadow-sm hover:bg-accent hover:text-accent-foreground">
                Back to Doctors
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="w-full flex justify-start bg-transparent border-b rounded-none h-auto p-0 space-x-8 overflow-x-auto scrollbar-hide">
          <TabsTrigger value="profile" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none text-base py-3 px-1 data-[state=active]:text-primary font-semibold text-muted-foreground">
            Doctor Profile
          </TabsTrigger>
          {(profile.expertise || profile.services_offered) && (
            <TabsTrigger value="expertise" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none text-base py-3 px-1 data-[state=active]:text-primary font-semibold text-muted-foreground">
              Expertise & Services
            </TabsTrigger>
          )}
          {(profile.awards_honors || profile.research_publications || profile.education_fellowships) && (
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none text-base py-3 px-1 data-[state=active]:text-primary font-semibold text-muted-foreground">
              Rich Portfolio
            </TabsTrigger>
          )}
        </TabsList>
        
        {/* Profile Tab */}
        <TabsContent value="profile" className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="border-none shadow-none bg-transparent">
            <CardContent className="p-0">
              {profile.about_bio ? (
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <Stethoscope className="text-primary w-6 h-6" /> About {doctor.name}
                  </h3>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {profile.about_bio}
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground italic">No biography available.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* Expertise Tab */}
        <TabsContent value="expertise" className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid md:grid-cols-2 gap-8">
            {profile.expertise && (
              <Card className="bg-background shadow-sm border-border/50">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-primary border-b pb-4">
                    <Activity className="w-5 h-5" /> Area of Expertise
                  </h3>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {profile.expertise}
                  </div>
                </CardContent>
              </Card>
            )}
            
            {profile.services_offered && (
              <Card className="bg-background shadow-sm border-border/50">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-primary border-b pb-4">
                    <Stethoscope className="w-5 h-5" /> Services & Procedures
                  </h3>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {profile.services_offered}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
        
        {/* Portfolio Tab */}
        <TabsContent value="portfolio" className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="space-y-8">
            {profile.education_fellowships && (
              <Card className="bg-background shadow-sm border-border/50">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
                    <GraduationCap className="w-5 h-5" /> Education & Fellowships
                  </h3>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap pl-7 border-l-2 border-primary/20">
                    {profile.education_fellowships}
                  </div>
                </CardContent>
              </Card>
            )}
            
            {profile.awards_honors && (
              <Card className="bg-background shadow-sm border-border/50">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
                    <Award className="w-5 h-5" /> Awards & Honors
                  </h3>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap pl-7 border-l-2 border-primary/20">
                    {profile.awards_honors}
                  </div>
                </CardContent>
              </Card>
            )}
            
            {profile.research_publications && (
              <Card className="bg-background shadow-sm border-border/50">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
                    <BookOpen className="w-5 h-5" /> Research & Publications
                  </h3>
                  <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap pl-7 border-l-2 border-primary/20">
                    {profile.research_publications}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
