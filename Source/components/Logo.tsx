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
        <path id="topArc" d="M 18,100 A 82,82 0 1,1 182,100" />
        <path id="botArc" d="M 18,100 A 82,82 0 0,0 182,100" />
        <path id="estArc" d="M 58,100 A 42,42 0 1,1 142,100" />
        <path id="wing" d="M 102.5,80 C 120,80 135,75 148,65 C 140,75 130,82 122,85 L 140,86 C 130,94 120,98 112,100 L 128,101 C 120,108 110,111 102.5,111 Z" />
      </defs>

      {/* Outer Text */}
      <text fontFamily="ui-serif, Georgia, serif" fontWeight="800" fontSize="15px" fill="#3B9084" letterSpacing="1px">
        <textPath href="#topArc" startOffset="50%" textAnchor="middle">
          ADIKESH MULTISPECIALITY
        </textPath>
      </text>
      <text fontFamily="ui-serif, Georgia, serif" fontWeight="800" fontSize="16px" fill="#3B9084" letterSpacing="6px">
        <textPath href="#botArc" startOffset="50%" textAnchor="middle">
          HOSPITAL GONDIA
        </textPath>
      </text>

      {/* Inner Circle (with bottom gap for the staff) */}
      <path d="M 96,159.8 A 60,60 0 1,1 104,159.8" stroke="#3B9084" strokeWidth="1.5" fill="none" />

      {/* Divider Arc (Concentric with circle) */}
      <path d="M 68,68 A 45,45 0 0,1 132,68" stroke="#3B9084" strokeWidth="1.5" fill="none" />

      {/* EST 2026 */}
      <text fontFamily="ui-sans-serif, system-ui, sans-serif" fontWeight="bold" fontSize="11px" fill="#3B9084" letterSpacing="3px">
        <textPath href="#estArc" startOffset="50%" textAnchor="middle">
          EST 2026
        </textPath>
      </text>

      {/* Top Cross */}
      <path d="M 98,46 h 4 v 4 h 4 v 4 h -4 v 4 h -4 v -4 h -4 v -4 h 4 z" fill="#3B9084" />

      {/* Caduceus Layer 1: Back Snakes */}
      <g fill="none" stroke="#3B9084" strokeWidth="3.5" strokeLinecap="round">
        <path d="M 100,90 C 70,90 70,110 100,110" /> {/* Top Left Loop */}
        <path d="M 100,110 C 130,110 130,130 100,130" /> {/* Mid Right Loop */}
        <path d="M 100,130 C 75,130 75,152 100,152" /> {/* Bot Left Loop */}
      </g>

      {/* Caduceus Layer 2: Staff and Wings */}
      <polygon points="97.5,62 102.5,62 102.5,152 100,160 97.5,152" fill="#3B9084" />
      <use href="#wing" fill="#3B9084" />
      <use href="#wing" transform="scale(-1, 1) translate(-200, 0)" fill="#3B9084" />

      {/* Caduceus Layer 3: Front Snakes */}
      <g fill="none" strokeLinecap="round">
        {/* White outlines to cut the background elements and create the 3D interlacing effect */}
        <g stroke="#ffffff" strokeWidth="6.5">
          <path d="M 100,90 C 130,90 130,110 100,110" />
          <path d="M 100,110 C 70,110 70,130 100,130" />
          <path d="M 100,130 C 125,130 125,152 100,152" />
        </g>
        {/* Teal snake bodies */}
        <g stroke="#3B9084" strokeWidth="3.5">
          <path d="M 100,90 C 130,90 130,110 100,110" />
          <path d="M 100,110 C 70,110 70,130 100,130" />
          <path d="M 100,130 C 125,130 125,152 100,152" />
        </g>
      </g>
    </svg>
  );
}
