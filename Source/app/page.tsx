import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShinyButton } from '@/components/ui/ShinyButton';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { TextReveal } from '@/components/ui/TextReveal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  CalendarPlus,
  Stethoscope,
  MapPin,
  ClipboardList,
  MessageCircle,
  HeartPulse,
  Activity,
  Brain,
  Bone,
  ArrowRight,
  ShieldCheck,
  Clock,
  Users,
  ChevronDown,
} from 'lucide-react';
import { sectionHero, sectionAlt, iconBox, iconBoxSm, cardHover, cardDept, heading2, subtext, imageGradient } from '@/lib/ui';
import prisma from "@/utils/db";

export const metadata: Metadata = {
  title: 'Adikesh Multispeciality Hospital | Expert Care',
  description:
    'World-class healthcare services. Book appointments with top specialists at Adikesh Multispeciality Hospital.',
};

export default async function HomePage() {
  // ponytail ultra: grab live data directly in the server component, no API boilerplate
  const hospital = await prisma.hospital.findFirst();
  const doctors = hospital ? await prisma.user.findMany({
    where: { role: "DOCTOR", hospital_id: hospital.id, status: "ACTIVE" },
    select: { id: true, name: true }
  }) : [];
  
  const departments = hospital ? await prisma.department.findMany({
    where: { hospital_id: hospital.id },
    select: { id: true, name: true }
  }) : [];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-background pt-24 pb-32">
        {/* Background Rings */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none opacity-20 dark:opacity-5">
          <div className="absolute inset-0 border-[40px] border-primary/20 rounded-full scale-75" />
          <div className="absolute inset-0 border-[40px] border-primary/10 rounded-full scale-100" />
        </div>

        <div className="container relative z-10 px-4 md:px-8 mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column (Text & Search) */}
            <div className="flex flex-col items-start text-left">
              <ScrollReveal delay={0.1}>
                <div className="inline-flex items-center text-primary font-semibold mb-6">
                  <Activity className="h-5 w-5 mr-2" />
                  <span>Adikesh Multispeciality Hospital</span>
                </div>
              </ScrollReveal>

              <TextReveal 
                className="text-5xl md:text-7xl font-extrabold tracking-tight text-[#0A0F2C] dark:text-foreground mb-6 leading-tight"
                segments={[
                  { text: "Your Health", className: "block mb-2" },
                  { text: "Our Priority", className: "block" }
                ]} 
              />

              <ScrollReveal delay={0.2}>
                <p className="text-lg text-muted-foreground mb-10 max-w-lg">
                  We provide comprehensive healthcare services with a personal touch,
                  ensuring you receive the best care possible.
                </p>
              </ScrollReveal>

              {/* Search Bar */}
              <ScrollReveal delay={0.3} className="w-full">
                <form action="/book" method="GET" className="flex flex-col md:flex-row items-stretch md:items-center bg-white dark:bg-card rounded-3xl md:rounded-full p-2 md:pr-2 md:pl-4 shadow-xl border border-border/50 max-w-2xl w-full gap-2 md:gap-0">
                  <div className="flex-1 flex items-center px-4 py-3 md:py-2 border-b md:border-b-0 md:border-r border-border/50 w-full relative">
                    <select aria-label="Select Department" name="department" className="w-full bg-transparent text-sm text-muted-foreground outline-none cursor-pointer appearance-none z-10 pr-8" defaultValue="">
                      <option value="" disabled>Select Department</option>
                      {departments.map(dept => (
                        <option key={dept.id} value={dept.id}>{dept.name}</option>
                      ))}
                    </select>
                    <ChevronDown className="h-4 w-4 text-muted-foreground absolute right-4 pointer-events-none" />
                  </div>
                  <div className="flex-1 flex items-center px-4 py-3 md:py-2 w-full relative">
                    <select aria-label="Select Doctor" name="doctor" className="w-full bg-transparent text-sm text-muted-foreground outline-none cursor-pointer appearance-none z-10 pr-8" defaultValue="">
                      <option value="" disabled>Select Doctor</option>
                      {doctors.map(doc => (
                        <option key={doc.id} value={doc.id}>Dr. {doc.name}</option>
                      ))}
                    </select>
                    <ChevronDown className="h-4 w-4 text-muted-foreground absolute right-4 pointer-events-none" />
                  </div>
                  <button type="submit" className="bg-primary hover:bg-primary/90 text-white px-8 py-3 md:py-4 rounded-2xl md:rounded-full text-sm font-semibold transition-colors w-full md:w-auto mt-2 md:mt-0 whitespace-nowrap">
                    Find Doctors
                  </button>
                </form>
              </ScrollReveal>
            </div>

            {/* Right Column (Image & Badges) */}
            <div className="relative h-[600px] hidden lg:flex items-end justify-center">
              <ScrollReveal delay={0.4} className="relative z-10 w-full h-full flex justify-center items-end">
                <img
                  src="https://www.pngall.com/wp-content/uploads/2018/05/Doctor-PNG-Images.png"
                  alt="Doctor"
                  className="object-contain object-bottom h-full scale-[1.35] translate-y-6"
                />
              </ScrollReveal>

              {/* Floating Badges */}
              <div className="absolute top-1/4 left-0 z-20 animate-[bounce_4s_infinite]">
                <div className="bg-white dark:bg-card px-4 py-2 rounded-full shadow-lg flex items-center space-x-2 border border-border/50">
                  <div className="bg-primary/10 p-1.5 rounded-full text-primary">
                    <HeartPulse className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-semibold text-[#0A0F2C] dark:text-foreground">Cardiology</span>
                </div>
              </div>

              <div className="absolute bottom-1/4 left-10 z-20 animate-[bounce_5s_infinite_reverse]">
                <div className="bg-white dark:bg-card px-4 py-2 rounded-full shadow-lg flex items-center space-x-2 border border-border/50">
                  <div className="bg-primary/10 p-1.5 rounded-full text-primary">
                    <Brain className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-semibold text-[#0A0F2C] dark:text-foreground">Neurology</span>
                </div>
              </div>

              <div className="absolute bottom-1/3 right-0 z-20 animate-[bounce_6s_infinite]">
                <div className="bg-white dark:bg-card px-4 py-2 rounded-full shadow-lg flex items-center space-x-2 border border-border/50">
                  <div className="bg-primary/10 p-1.5 rounded-full text-primary">
                    <Bone className="h-4 w-4" />
                  </div>
                  <span className="text-sm font-semibold text-[#0A0F2C] dark:text-foreground">Orthopedics</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Quick Links Bar (Overlapping Hero) */}
      <section className="relative z-20 -mt-20 container px-4 md:px-8 mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { title: "Book Appointment", icon: CalendarPlus, href: "/book" },
            { title: "Our Specialities", icon: Stethoscope, href: "/departments" },
            { title: "Our Locations", icon: MapPin, href: "/contact" },
            { title: "Our Doctors", icon: Users, href: "/doctors" },
            { title: "View Medical Records", icon: ClipboardList, href: "/patient/reports" },
            { title: "Free Second Opinion", icon: MessageCircle, href: "/contact" },
          ].map((link, i) => {
            const Icon = link.icon;
            return (
              <ScrollReveal key={link.title} delay={i * 0.1}>
                <Link href={link.href} className="block h-full group">
                  <Card className="h-full border-primary/20 hover:border-primary transition-colors bg-background shadow-md group-hover:-translate-y-1 duration-300">
                    <CardContent className="p-4 sm:p-6 flex flex-col items-center justify-center text-center space-y-4 h-full">
                      <div className="h-14 w-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="h-7 w-7" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-semibold text-sm sm:text-base text-primary/90 leading-tight">
                        {link.title}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-8 mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Centers of Excellence
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our multidisciplinary teams provide comprehensive care across a
              wide range of medical specialties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Dept 1 */}
            <ScrollReveal delay={0.1}>
              <Link href="/departments/cardiology" className="block group">
              <Card className="h-full border-border/50 hover:border-primary/50 transition-colors bg-gradient-to-br from-background to-muted/50">
                <CardHeader>
                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <HeartPulse className="h-6 w-6" />
                  </div>
                  <CardTitle>Cardiology</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Advanced heart care, diagnostics, and surgical interventions
                    by leading cardiologists.
                  </p>
                </CardContent>
              </Card>
              </Link>
            </ScrollReveal>

            {/* Dept 2 */}
            <ScrollReveal delay={0.2}>
              <Link href="/departments/neurology" className="block group">
              <Card className="h-full border-border/50 hover:border-primary/50 transition-colors bg-gradient-to-br from-background to-muted/50">
                <CardHeader>
                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Brain className="h-6 w-6" />
                  </div>
                  <CardTitle>Neurology</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive treatment for brain, spine, and nervous system
                    disorders.
                  </p>
                </CardContent>
              </Card>
              </Link>
            </ScrollReveal>

            {/* Dept 3 */}
            <ScrollReveal delay={0.3}>
              <Link href="/departments/orthopedics" className="block group">
              <Card className="h-full border-border/50 hover:border-primary/50 transition-colors bg-gradient-to-br from-background to-muted/50">
                <CardHeader>
                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Bone className="h-6 w-6" />
                  </div>
                  <CardTitle>Orthopedics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Expert care for joint replacements, sports injuries, and
                    complex trauma.
                  </p>
                </CardContent>
              </Card>
              </Link>
            </ScrollReveal>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/departments"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-10 px-8"
            >
              View All Departments
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={sectionAlt}>
        <div className="container px-4 md:px-8 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Trust Adikesh?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We combine years of medical expertise with cutting-edge
                technology to deliver the best possible outcomes for our
                patients.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className={iconBoxSm}>
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Accredited Quality
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Recognized by national health boards for our impeccable
                      standards of care and hygiene.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className={iconBoxSm}>
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Expert Specialists
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Our panel consists of over 50 highly experienced and
                      globally trained doctors.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className={iconBoxSm}>
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Zero Wait Times
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Optimized scheduling and online appointments mean less
                      waiting and faster care.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-border">
              <Image
                src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=2000&auto=format&fit=crop"
                alt="Hospital Facility"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <ScrollReveal delay={0.2} direction="up">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-3xl font-bold text-primary">10k+</p>
                          <p className="text-sm text-muted-foreground">Happy Patients</p>
                        </div>
                        <div className="h-12 w-px bg-border mx-4" />
                        <div>
                          <p className="text-3xl font-bold text-primary">15+</p>
                          <p className="text-sm text-muted-foreground">
                            Years Experience
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
