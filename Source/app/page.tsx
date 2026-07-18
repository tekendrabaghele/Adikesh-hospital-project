import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShinyButton } from '@/components/ui/ShinyButton';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { TextReveal } from '@/components/ui/TextReveal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Phone,
  Calendar,
  HeartPulse,
  Activity,
  Brain,
  Bone,
  ArrowRight,
  ShieldCheck,
  Clock,
  Users,
} from 'lucide-react';
import { sectionHero, sectionAlt, iconBox, iconBoxSm, cardHover, cardDept, heading2, subtext, imageOverlayCard, imageGradient } from '@/lib/ui';

export const metadata: Metadata = {
  title: 'Adikesh Multispeciality Hospital | Expert Care',
  description:
    'World-class healthcare services. Book appointments with top specialists at Adikesh Multispeciality Hospital.',
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className={sectionHero}>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop')] bg-cover bg-center opacity-5 dark:opacity-10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent dark:from-primary/5" />

        <div className="container relative z-10 px-4 md:px-8 mx-auto text-center">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm text-primary mb-8">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse" />
            24/7 Emergency Services Available
          </div>

          <TextReveal 
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6 max-w-4xl mx-auto"
            segments={[
              { text: "World-Class Care," },
              { text: " Right Here.", className: "text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400" }
            ]} 
          />

          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Experience healthcare excellence with our team of top specialists,
            state-of-the-art technology, and compassionate care.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/book">
              <ShinyButton
                type="button"
                size="lg"
                className="h-14 px-8 text-lg w-full sm:w-auto group"
              >
                Book Appointment
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </ShinyButton>
            </Link>
            <Link
              href="/doctors"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-card text-card-foreground shadow-sm hover:bg-accent hover:text-accent-foreground h-14 px-8 text-lg w-full sm:w-auto"
            >
              Find a Doctor
            </Link>
            <Link
              href="/announcements"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-card text-card-foreground shadow-sm hover:bg-accent hover:text-accent-foreground h-14 px-8 text-lg w-full sm:w-auto"
            >
              Announcements
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Actions Bar (Overlapping Hero) */}
      <section className="relative z-20 -mt-16 container px-4 md:px-8 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScrollReveal delay={0.1}>
            <Card className="group hover:-translate-y-1 transition-transform duration-300">
              <CardContent className="p-6 flex items-start space-x-4">
                <div className={iconBox}>
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Emergency Contact</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    +91 98765 43210
                  </p>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <Card className="group hover:-translate-y-1 transition-transform duration-300">
              <CardContent className="p-6 flex items-start space-x-4">
                <div className={iconBox}>
                  <Calendar className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Working Hours</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    24/7 Outpatient Dept.
                  </p>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <Card className="group hover:-translate-y-1 transition-transform duration-300">
              <CardContent className="p-6 flex items-start space-x-4">
                <div className={iconBox}>
                  <Activity className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Ambulance Service</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    +91 98765 43211
                  </p>
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>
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
