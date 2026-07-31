import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  Phone,
  Ambulance,
  Bot,
  ShieldCheck,
  Award,
  ArrowRight,
  Clock,
  Activity,
  Microscope,
  HeartPulse,
  CheckCircle2,
  Star,
  MapPin,
  Sparkles,
  ChevronRight,
  User,
  UserCheck,
  Stethoscope,
  Building2
} from 'lucide-react';
import prisma from "@/utils/db";
import { unstable_cache } from 'next/cache';
import { Logo } from '@/components/ui/Logo';
// NOTE: hospitalData contains some TypeScript types that we might need to remove or ignore if they fail to compile, 
// but assuming we're just importing the constants
import { DEPARTMENTS, HEALTH_PACKAGES, HOSPITAL_INFO, FAQ_ITEMS } from '@/utils/hospitalData';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Adikesh Multispeciality Hospital - Advanced Healing',
  description: 'Region\'s premier healthcare institution equipped with 24x7 Cath Lab, Level-3 NICU, Robotic Surgery, and leading medical consultants.',
};

const getCachedHospitalData = unstable_cache(
  async () => {
    const hospital = await prisma.hospital.findFirst();
    const doctors = hospital ? await prisma.user.findMany({
      where: { role: "DOCTOR", hospital_id: hospital.id, status: "ACTIVE" },
      select: { 
        id: true, 
        name: true,
        doctor_profile: {
          select: {
            speciality: true,
            designation: true,
            image_url: true,
            experience_years: true,
            languages_spoken: true,
          }
        }
      },
      take: 4,
    }) : [];
    
    return { hospital, doctors };
  },
  ['home-page-data-v3'],
  { revalidate: 3600 }
);

export default async function HomePage() {
  const { hospital, doctors } = await getCachedHospitalData();

  const heroImage = "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop";
  const doctorConsultImage = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2000&auto=format&fit=crop";

  return (
    <main className="space-y-12 pb-12 font-sans bg-white">
      
      {/* Hero Banner Section */}
      <section className="relative bg-gradient-to-b from-[#004d4d] via-[#008080] to-teal-900 text-white overflow-hidden pt-8 pb-16 px-4">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Left Hero Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-800/80 border border-teal-400/30 text-teal-100 text-xs font-semibold backdrop-blur-xs">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Multi-Speciality Tertiary Care Hospital • Bengaluru</span>
            </div>

            <div className="space-y-2">
              <Logo size="xl" variant="white" />
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight mt-2">
                Advanced Healing, <br className="hidden sm:inline" />
                <span className="text-amber-300">Compassionate Care.</span>
              </h1>
              <p className="text-sm sm:text-base text-teal-100 max-w-xl font-normal leading-relaxed">
                Region's premier healthcare institution equipped with 24x7 Cath Lab, Level-3 NICU, Robotic Surgery, and 65+ leading medical consultants.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/book"
                className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm shadow-lg transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book OPD Consultation</span>
              </Link>

              <a
                href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
                className="px-5 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-2 border border-rose-400/40"
              >
                <Ambulance className="w-4 h-4" />
                <span>24/7 Emergency Dispatch</span>
              </a>

              <Link
                href="/ai-symptom-assistant"
                className="px-4 py-3.5 rounded-xl bg-teal-800/90 hover:bg-teal-700 text-teal-100 font-semibold text-xs sm:text-sm border border-teal-500/50 transition-all flex items-center gap-2"
              >
                <Bot className="w-4 h-4 text-emerald-300" />
                <span>AI Health Advisor</span>
              </Link>
            </div>

            {/* Accreditation Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-4 text-xs text-teal-200 border-t border-teal-700/60">
              <div className="flex items-center gap-1.5 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>NABH Accredited Hospital</span>
              </div>
              <div className="flex items-center gap-1.5 font-semibold">
                <Microscope className="w-4 h-4 text-emerald-400" />
                <span>NABL Pathology Labs</span>
              </div>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-amber-300 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
            <img
              src={heroImage}
              alt="Hospital building and staff"
              referrerPolicy="no-referrer"
              className="relative w-full h-[480px] object-cover rounded-3xl border-4 border-white/10 shadow-2xl"
            />
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                <Activity className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900">50,000+</p>
                <p className="text-xs font-bold text-slate-500">Happy Patients Treated</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Strip */}
      <section className="max-w-7xl mx-auto px-4 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-2 sm:p-4 grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
          <div className="flex flex-col items-center text-center p-3 sm:p-4 rounded-xl hover:bg-slate-50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2 sm:mb-3">
              <UserCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">Expert Doctors</h3>
            <p className="text-[10px] sm:text-xs text-slate-500 mt-1">65+ Specialists</p>
          </div>
          <div className="flex flex-col items-center text-center p-3 sm:p-4 rounded-xl hover:bg-slate-50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-teal-50 text-[#008080] flex items-center justify-center mb-2 sm:mb-3">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">Modern ICU</h3>
            <p className="text-[10px] sm:text-xs text-slate-500 mt-1">Level-3 Facilities</p>
          </div>
          <div className="flex flex-col items-center text-center p-3 sm:p-4 rounded-xl hover:bg-slate-50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mb-2 sm:mb-3">
              <HeartPulse className="w-5 h-5" />
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">24x7 Cath Lab</h3>
            <p className="text-[10px] sm:text-xs text-slate-500 mt-1">Cardiac Emergency</p>
          </div>
          <div className="flex flex-col items-center text-center p-3 sm:p-4 rounded-xl hover:bg-slate-50 transition-colors">
            <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mb-2 sm:mb-3">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">Robotic Surgery</h3>
            <p className="text-[10px] sm:text-xs text-slate-500 mt-1">Minimal Invasive</p>
          </div>
        </div>
      </section>

      {/* Featured Specialists */}
      <section className="max-w-7xl mx-auto px-4 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#008080] bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
              Our Medical Experts
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
              Consult Top Specialists
            </h2>
          </div>
          
          <Link
            href="/doctors"
            className="text-xs font-bold text-[#008080] hover:text-teal-800 flex items-center gap-1 shrink-0"
          >
            <span>View All Doctors</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doctor) => (
             <div key={doctor.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="relative h-48 bg-slate-100 overflow-hidden">
                   <div className="absolute inset-0 bg-[#008080]/10 group-hover:bg-transparent transition-colors z-10"></div>
                   {doctor.doctor_profile?.image_url ? (
                      <img src={doctor.doctor_profile.image_url} alt={doctor.name || "Doctor"} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                   ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300"><User className="w-16 h-16" /></div>
                   )}
                   <div className="absolute top-3 right-3 z-20 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md shadow-sm border border-slate-200/50 flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      <span className="text-[10px] font-bold text-slate-700">4.9</span>
                   </div>
                </div>
                <div className="p-4 flex flex-col min-h-[180px]">
                   <h3 className="font-bold text-slate-900 text-lg mb-1">{doctor.name}</h3>
                   <p className="text-xs font-semibold text-[#008080] mb-2">{doctor.doctor_profile?.speciality || 'Specialist'}</p>
                   <p className="text-xs text-slate-500 mb-4 line-clamp-2">{doctor.doctor_profile?.designation}</p>
                   
                   <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex flex-col">
                         <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Experience</span>
                         <span className="text-sm font-black text-slate-800">{doctor.doctor_profile?.experience_years || '5+'} Yrs</span>
                      </div>
                      <Link href="/book" className="px-4 py-2 bg-teal-50 hover:bg-[#008080] hover:text-white text-[#008080] text-xs font-bold rounded-lg transition-colors shadow-sm">
                         Book Appt
                      </Link>
                   </div>
                </div>
             </div>
          ))}
        </div>
      </section>

      {/* Centers of Excellence */}
      <section className="bg-slate-50 border-y border-slate-200 mt-12 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Centers of Excellence
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Multi-disciplinary clinical care backed by modular operation theaters and ICU beds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.slice(0, 6).map((dept: any, index: number) => (
              <div key={index} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow group flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#008080] flex items-center justify-center shrink-0 group-hover:bg-[#008080] group-hover:text-white transition-colors">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{dept.name}</h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mb-3">
                    {dept.description}
                  </p>

                  <div className="space-y-2 text-[11px] mb-4">
                    <p className="text-teal-800 font-bold">Head: {dept.headDoctorName}</p>
                    <p className="text-slate-500">OPD: {dept.opdSchedule}</p>
                  </div>

                  <Link
                    href="/departments"
                    className="w-full py-2 bg-teal-50 hover:bg-teal-100 text-[#008080] font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>View Department & Specialists</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preventive Health Packages Spotlight */}
      <section className="max-w-7xl mx-auto px-4 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Preventive Healthcare
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
              Popular Master Health Packages
            </h2>
          </div>

          <Link
            href="/packages"
            className="text-xs font-bold text-[#008080] hover:text-teal-800 flex items-center gap-1 shrink-0"
          >
            <span>View All Packages</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HEALTH_PACKAGES.slice(0, 3).map((pkg: any) => (
            <div
              key={pkg.id}
              className={`bg-white rounded-2xl border p-6 flex flex-col justify-between shadow-xs transition-all ${
                pkg.popular ? 'border-[#008080] ring-1 ring-[#008080]/30' : 'border-slate-200'
              }`}
            >
              <div>
                {pkg.popular && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white bg-[#008080] px-2.5 py-0.5 rounded-full inline-block mb-2">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-bold text-slate-900">{pkg.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{pkg.description}</p>

                <div className="my-4 p-3 bg-slate-50 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>Tests Included:</span>
                    <span className="text-[#008080]">{pkg.testsIncludedCount} Parameters</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Fasting Required:</span>
                    <span>{pkg.fastingRequired ? '10-12 Hrs Fasting' : 'No Fasting'}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Report Time:</span>
                    <span>{pkg.reportDeliveryHours} Hours</span>
                  </div>
                </div>

                <ul className="text-xs text-slate-600 space-y-1.5 mb-6">
                  {pkg.includedTests.slice(0, 4).map((t: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                  {pkg.includedTests.length > 4 && (
                    <li className="text-[11px] text-[#008080] font-bold pl-5">
                      + {pkg.includedTests.length - 4} More Tests
                    </li>
                  )}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 line-through mr-1">₹{pkg.originalPrice}</span>
                  <span className="text-xl font-black text-slate-900">₹{pkg.discountedPrice}</span>
                </div>

                <Link
                  href="/book"
                  className="px-4 py-2.5 rounded-xl bg-[#008080] hover:bg-teal-800 text-white text-xs font-bold transition-all shadow-xs"
                >
                  Book Package
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Doctor Consultation Banner */}
      <section className="max-w-7xl mx-auto px-4 pt-6">
        <div className="bg-gradient-to-r from-teal-900 via-teal-800 to-[#008080] rounded-3xl p-6 sm:p-10 text-white overflow-hidden relative shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-300 bg-teal-950/80 px-3 py-1 rounded-full border border-teal-600">
                Patient Comfort First
              </span>
              <h2 className="text-2xl sm:text-3xl font-black leading-tight">
                In-Person Hospital OPD & Online Video Consultations
              </h2>
              <p className="text-xs sm:text-sm text-teal-100 leading-relaxed">
                Connect with our senior doctors from the comfort of your home or visit our modern OPD center with zero queue waiting times using your digital token.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/book"
                  className="px-6 py-3 rounded-xl bg-white text-[#008080] font-bold text-xs sm:text-sm hover:bg-teal-50 shadow-md"
                >
                  Book Consultation Slot
                </Link>
                <a
                  href={`tel:${HOSPITAL_INFO.receptionPhone}`}
                  className="px-5 py-3 rounded-xl bg-teal-800/80 text-white font-bold text-xs sm:text-sm border border-teal-600"
                >
                  Call OPD Desk: {HOSPITAL_INFO.receptionPhone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <img
                src={doctorConsultImage}
                alt="Doctor consultation"
                referrerPolicy="no-referrer"
                className="w-full h-64 object-cover rounded-2xl border-2 border-white/20 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 pt-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-slate-500">Quick help regarding OPD booking, insurance, emergency, and reports.</p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item: any, index: number) => (
            <div key={index} className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-teal-50 text-[#008080] flex items-center justify-center text-[10px] font-black shrink-0">
                  Q
                </span>
                <span>{item.q}</span>
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed pl-7">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
