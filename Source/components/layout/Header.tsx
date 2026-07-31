import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShinyButton } from '@/components/ui/ShinyButton';
import { Activity, Phone, Search, Globe, ShieldCheck, FileCheck } from 'lucide-react';
import { AuthNav } from './AuthNav';
import { MobileNav } from './MobileNav';
import { GlobalSearch } from './GlobalSearch';
import { Logo } from '@/components/ui/Logo';

import prisma from '@/utils/db';
import { unstable_cache } from 'next/cache';
import { HideOnAdmin } from './HideOnAdmin';

const getCachedDepartments = unstable_cache(
  async () => {
    return prisma.department.findMany({
      orderBy: { name: 'asc' },
    });
  },
  ['header-departments'],
  { revalidate: 3600 }
);

export async function Header() {
  const departments = await getCachedDepartments();

  const navItems = [
    {
      label: 'About',
      href: '/about',
      dropdown: [
        { label: 'Leadership Team', href: '/about/leadership' },
        { label: 'Awards & Recognition', href: '/about/awards' },
        { label: 'Achievements', href: '/about/achievements' },
        { label: 'Gallery', href: '/about/gallery' },
      ],
    },
    {
      label: 'Specialities',
      href: '/departments',
      dropdown: departments.length > 0 ? departments.map(dept => ({ label: dept.name, href: '/departments' })) : [
        { label: 'Cardiology', href: '/departments' },
        { label: 'Neurology', href: '/departments' },
        { label: 'Orthopedics', href: '/departments' },
      ],
    },
    {
      label: 'Patient Info',
      href: '#',
      dropdown: [
        { label: 'Surgery Care', href: '/services' },
        { label: 'Diagnostics', href: '/services' },
        { label: 'Procedure Cost', href: '/services' },
        { label: 'Health Infographics', href: '/services' },
      ],
    },
    {
      label: 'Doctors',
      href: '/doctors',
      dropdown: null,
    },
    {
      label: 'Contact Us',
      href: '/contact',
      dropdown: null,
    }
  ];

  return (
    <header className="w-full z-50 bg-background flex flex-col">
      {/* Top Utility Bar */}
      <div className="bg-[#1e1432] text-white py-2 px-4 md:px-8 text-xs font-medium border-b border-white/10 hidden sm:block">
        <div className="container mx-auto flex items-center justify-between">
          {/* Left Side: Language & Accreditations */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 cursor-pointer hover:text-gray-300 transition">
              <Globe className="w-4 h-4" />
              <span>English</span>
            </div>
            <div className="hidden md:flex items-center space-x-4 opacity-80">
              <div className="flex items-center space-x-1" title="NABH Accredited">
                <ShieldCheck className="w-4 h-4 text-green-400" />
                <span>NABH</span>
              </div>
              <div className="flex items-center space-x-1" title="NABL Accredited">
                <FileCheck className="w-4 h-4 text-blue-400" />
                <span>NABL</span>
              </div>
            </div>
          </div>
          
          {/* Right Side: Emergency Numbers & Hidden Portal logic */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">24/7 APPOINTMENT HELPLINE</span>
              <a href="tel:+914045674567" className="flex items-center space-x-1 text-white hover:text-primary transition font-bold">
                <Phone className="w-3 h-3" />
                <span>+91 40 4567 4567</span>
              </a>
            </div>
            <div className="flex items-center space-x-2 hidden lg:flex">
              <span className="text-gray-400">INTERNATIONAL</span>
              <a href="tel:+918065906200" className="text-white hover:text-primary transition font-bold">
                +91 80659 06200
              </a>
            </div>
            
            {/* Approach A: Authenticated Users escape hatch (Hydrated Client Side) */}
            <AuthNav />
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-background border-b shadow-sm sticky top-0 z-40">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-8">
          
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 outline-none">
            <Logo size="md" />
          </Link>

          {/* Desktop Navigation */}
          <HideOnAdmin>
            <nav className="hidden lg:flex items-center space-x-1 h-full">
              {navItems.map((item) => (
                <div key={item.label} className="group h-full relative flex items-center">
                  <Link
                    href={item.href}
                    className="px-4 py-2 text-[15px] font-semibold text-foreground/80 hover:text-primary transition-colors flex items-center group-hover:text-primary"
                  >
                    {item.label}
                    {item.dropdown && (
                      <svg
                        className="ml-1 w-4 h-4 transition-transform group-hover:rotate-180"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </Link>

                  {/* Dropdown Menu */}
                  {item.dropdown && (
                    <div className="absolute top-[80px] left-0 w-64 bg-background border border-border/50 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50 py-2 rounded-b-md">
                      {item.dropdown.map((drop) => (
                        <Link
                          key={drop.label}
                          href={drop.href}
                          className="block px-6 py-3 text-sm text-foreground/70 hover:text-primary hover:bg-accent/50 transition-colors"
                        >
                          {drop.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </HideOnAdmin>

          {/* Right Action Icons & Mobile Toggle */}
          <div className="flex items-center space-x-2 md:space-x-4">
            <GlobalSearch />
            
            <HideOnAdmin>
              <ShinyButton
                href="/book"
                className="hidden md:inline-flex shadow hover:scale-105 transition-all px-6 py-2 rounded-full font-bold h-10"
              >
                Book Appointment
              </ShinyButton>
            </HideOnAdmin>

            <HideOnAdmin>
              <MobileNav navItems={navItems} />
            </HideOnAdmin>
          </div>
        </div>
      </div>
    </header>
  );
}
