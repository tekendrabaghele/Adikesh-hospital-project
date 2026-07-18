import React from 'react';

export function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      className={className}
      aria-label="Adikesh Multispeciality Clinic Logo"
    >
      <defs>
        <path id="topArc" d="M 18,100 a 82,82 0 1,1 164,0" />
        <path id="bottomArc" d="M 22,100 a 78,78 0 0,0 156,0" />
        <linearGradient id="bgGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
      </defs>

      {/* Outer Ring Background */}
      <circle cx="100" cy="100" r="96" fill="url(#bgGradient)" stroke="#94a3b8" strokeWidth="2" />
      <circle cx="100" cy="100" r="68" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />

      {/* Ring Text */}
      <text fontFamily="Arial, Helvetica, sans-serif" fontWeight="bold" fontSize="16px" fill="#0f172a" letterSpacing="1px">
        <textPath href="#topArc" startOffset="50%" textAnchor="middle">
          ★ ADIKESH MULTISPECIALITY CLINIC ★
        </textPath>
      </text>
      <text fontFamily="Arial, Helvetica, sans-serif" fontWeight="bold" fontSize="22px" fill="#0f172a" letterSpacing="3px">
        <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
          GONDIA
        </textPath>
      </text>

      {/* Center Red Cross */}
      <path d="M 92,42 h 16 v 14 h 14 v 16 h -14 v 14 h -16 v -14 h -14 v -16 h 14 z" fill="#b91c1c" />

      {/* White Caduceus Inside Cross */}
      <line x1="100" y1="46" x2="100" y2="82" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <path d="M 95,50 c -7,-2 -7,10 0,12 c 7,2 7,10 0,12 c -7,2 -7,10 0,12" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />

      {/* Blue Snake / Ribbon */}
      <path d="M 85,88 Q 40,115 100,140 T 100,175" fill="none" stroke="#1e3a8a" strokeWidth="10" strokeLinecap="round" />
      <path d="M 115,88 Q 160,115 100,140" fill="none" stroke="#2563eb" strokeWidth="10" strokeLinecap="round" />
      <line x1="100" y1="130" x2="100" y2="185" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />

      {/* Green Leaves Left */}
      <path d="M 45,95 C 30,70 55,70 55,70 C 55,70 65,85 45,95 Z" fill="#15803d" />
      <path d="M 38,120 C 20,95 45,90 45,90 C 45,90 55,110 38,120 Z" fill="#15803d" />

      {/* Green Leaves Right */}
      <path d="M 155,95 C 170,70 145,70 145,70 C 145,70 135,85 155,95 Z" fill="#15803d" />
      <path d="M 162,120 C 180,95 155,90 155,90 C 155,90 145,110 162,120 Z" fill="#15803d" />

      {/* Small White Circle with Black Cross */}
      <circle cx="65" cy="135" r="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M 63,127 h 4 v 6 h 6 v 4 h -6 v 6 h -4 v -6 h -6 v -4 h 6 z" fill="#0f172a" />
    </svg>
  );
}
