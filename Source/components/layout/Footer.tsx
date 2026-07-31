'use client';

import React from 'react';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Ambulance, 
  ChevronRight
} from 'lucide-react';

const HOSPITAL_INFO = {
  tagline: 'Advanced Healing, Compassionate Care',
  emergencyPhone: '+91 98765 43210',
  receptionPhone: '080-4567-8900',
  address: '123 Health Avenue, Medical District, Bengaluru, India 560001',
  email: 'contact@adikesh.hospital'
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-6 border-t-4 border-[#008080] font-sans">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
        
        {/* Column 1: Hospital Brand & Info */}
        <div className="space-y-4">
          <Logo size="md" variant="white" />
          <p className="text-xs text-slate-400 leading-relaxed">
            {HOSPITAL_INFO.tagline}. Delivering patient-centered clinical excellence with state-of-the-art diagnostic and surgical technology.
          </p>

          <div className="pt-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-950/80 border border-teal-700/50 text-teal-300 text-xs font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>NABH & NABL Accredited Center</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-400 pt-1">
            <span className="text-white font-semibold">Follow Us:</span>
            <a href="#social" className="hover:text-teal-300 transition-colors">Facebook</a> • 
            <a href="#social" className="hover:text-teal-300 transition-colors">Twitter</a> • 
            <a href="#social" className="hover:text-teal-300 transition-colors">LinkedIn</a> • 
            <a href="#social" className="hover:text-teal-300 transition-colors">Instagram</a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#008080]"></span>
            Quick Navigation
          </h4>
          <ul className="space-y-2 text-xs">
            {[
              { id: '/doctors', label: 'Find a Doctor & Book Slot' },
              { id: '/departments', label: 'Specialized Departments' },
              { id: '/packages', label: 'Health Checkup Packages' },
              { id: '/lab-tests', label: 'Book Lab & Diagnostic Tests' },
              { id: '/patient-portal', label: 'Download Lab Reports & OPD Slip' },
              { id: '/contact', label: 'Hospital Location & Directions' },
            ].map((item) => (
              <li key={item.id}>
                <Link
                  href={item.id}
                  className="flex items-center gap-1.5 hover:text-teal-300 transition-colors text-slate-400"
                >
                  <ChevronRight className="w-3 h-3 text-teal-500" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Medical Specialties */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#008080]"></span>
            Centers of Excellence
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>• Cardiology & 24x7 Cath Lab</li>
            <li>• Orthopedics & Robotic Joint Replacement</li>
            <li>• Neurology & Acute Stroke Unit</li>
            <li>• Pediatrics & Level-3 NICU</li>
            <li>• Gastroenterology & Advanced Endoscopy</li>
            <li>• Obstetrics & High-Risk Maternity Care</li>
            <li>• Oncology & Chemotherapy Unit</li>
            <li>• 24x7 Level-1 Trauma & Emergency</li>
          </ul>
        </div>

        {/* Column 4: Emergency & Direct Contact */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            Contact & Emergency
          </h4>

          <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800/40 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-300">
              <Ambulance className="w-4 h-4 text-rose-400" />
              <span>24x7 Casualty & Ambulance</span>
            </div>
            <a 
              href={`tel:${HOSPITAL_INFO.emergencyPhone}`}
              className="text-lg font-black text-white hover:text-rose-300 block tracking-wider"
            >
              {HOSPITAL_INFO.emergencyPhone}
            </a>
          </div>

          <div className="space-y-2 text-xs text-slate-400 pt-1">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>{HOSPITAL_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-teal-400 shrink-0" />
              <span>Helpline: {HOSPITAL_INFO.receptionPhone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-teal-400 shrink-0" />
              <span>{HOSPITAL_INFO.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-400 shrink-0" />
              <span>OPD: 8:00 AM - 8:00 PM (Mon-Sat)</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Disclaimer & Copyright */}
      <div className="max-w-7xl mx-auto px-4 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500 gap-3">
        <p>
          © {new Date().getFullYear()} <strong>Adikesh Multispeciality Hospital</strong>. All Rights Reserved. Designed for patient convenience and healthcare access.
        </p>
        <div className="flex items-center gap-4">
          <a href="#privacy" className="hover:text-slate-400">Privacy Policy</a>
          <span>•</span>
          <a href="#terms" className="hover:text-slate-400">Terms of Service</a>
          <span>•</span>
          <a href="#tpa" className="hover:text-slate-400">TPA Insurance Cashless List</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
