'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/ui/Logo';
import { AuthNav } from './AuthNav';
import { 
  Phone, 
  Ambulance, 
  Calendar, 
  Bot, 
  User, 
  Menu, 
  X, 
  Search, 
  ShieldCheck, 
  Clock,
  Sparkles,
  ChevronRight
} from 'lucide-react';

// Hardcoded for now based on adikesh_new, ideally moved to a constant
const HOSPITAL_INFO = {
  emergencyPhone: '+91 98765 43210',
  receptionPhone: '080-4567-8900'
};

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();

  const navItems = [
    { id: '/', label: 'Home' },
    { id: '/doctors', label: 'Find Doctors' },
    { id: '/departments', label: 'Specialties' },
    { id: '/packages', label: 'Health Checkups' },
    { id: '/lab-tests', label: 'Lab Tests' },
    { id: '/patient-portal', label: 'Patient Portal' },
    { id: '/contact', label: 'Contact & Map' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-teal-100 font-sans">
      {/* Top Emergency Announcement Bar */}
      <div className="bg-gradient-to-r from-teal-900 via-teal-800 to-teal-900 text-white py-1.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
            <div className="flex items-center gap-1.5 font-semibold text-amber-300 animate-pulse">
              <Ambulance className="w-4 h-4" />
              <span>24/7 Emergency & Casualty:</span>
              <a href={`tel:${HOSPITAL_INFO.emergencyPhone}`} className="underline font-bold text-white hover:text-amber-200">
                {HOSPITAL_INFO.emergencyPhone}
              </a>
            </div>
            <span className="hidden md:inline text-teal-400">|</span>
            <div className="hidden sm:flex items-center gap-1 text-teal-100">
              <Clock className="w-3.5 h-3.5 text-teal-300" />
              <span>OPD: 08:00 AM - 08:00 PM</span>
            </div>
            <span className="hidden lg:inline text-teal-400">|</span>
            <div className="hidden lg:flex items-center gap-1 text-teal-100">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>NABH & NABL Accredited Center</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/ai-symptom-assistant"
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-700 hover:bg-teal-600 text-teal-100 transition-colors text-[11px] font-medium border border-teal-500/50"
            >
              <Bot className="w-3.5 h-3.5 text-emerald-300" />
              <span>AI Symptom Assistant</span>
              <Sparkles className="w-3 h-3 text-amber-300" />
            </Link>

            <div className="flex items-center gap-1 hover:text-teal-200 transition-colors font-medium text-[11px]">
              <AuthNav />
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="text-left focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-lg p-1"
        >
          <Logo size="md" />
        </Link>

        {/* Global Search Bar (Desktop) */}
        <div className="hidden lg:flex items-center relative max-w-xs w-full">
          <input
            type="text"
            placeholder="Search doctors, specialties, tests..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:border-teal-600 focus:bg-white text-slate-800 placeholder-slate-400 transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-slate-400 hover:text-slate-600 text-xs"
            >
              ×
            </button>
          )}
        </div>

        {/* Quick CTA Actions */}
        <div className="hidden sm:flex items-center gap-2.5">
          <a
            href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 transition-colors text-xs font-bold"
          >
            <Phone className="w-3.5 h-3.5 text-rose-600" />
            <span>Emergency 24x7</span>
          </a>

          <Link
            href="/book"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#008080] hover:bg-teal-800 text-white shadow-sm transition-all text-xs font-bold"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-600 hover:text-teal-800 rounded-lg focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Navigation Bar (Desktop) */}
      <nav className="hidden md:block bg-slate-50/80 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = pathname === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.id}
                  className={`px-4 py-2.5 text-xs font-semibold tracking-wide transition-all border-b-2 ${
                    isActive
                      ? 'border-[#008080] text-[#008080] bg-teal-50/60'
                      : 'border-transparent text-slate-600 hover:text-teal-700 hover:bg-slate-100/60'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center text-[11px] text-teal-800 font-semibold gap-1 py-2 pr-2">
            <span>24/7 Helpline:</span>
            <a href={`tel:${HOSPITAL_INFO.receptionPhone}`} className="hover:underline">
              {HOSPITAL_INFO.receptionPhone}
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-3">
          {/* Mobile Search */}
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search doctors or tests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-teal-600"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          </div>

          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.id}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-left ${
                    isActive
                      ? 'bg-teal-50 text-[#008080]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-40" />
                </Link>
              )
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/book"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 rounded-lg bg-[#008080] text-white text-xs font-bold text-center flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>

            <a
              href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 rounded-lg bg-rose-600 text-white text-xs font-bold text-center flex items-center justify-center gap-2"
            >
              <Ambulance className="w-4 h-4" />
              <span>24/7 Emergency Call</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
