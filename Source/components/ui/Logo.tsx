import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon' | 'white';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', variant = 'full' }) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20'
  };

  const titleSizes = {
    sm: 'text-base font-bold tracking-wider',
    md: 'text-xl font-black tracking-widest',
    lg: 'text-2xl font-black tracking-widest',
    xl: 'text-4xl font-black tracking-widest'
  };

  const subtitleSizes = {
    sm: 'text-[9px] tracking-wider font-semibold',
    md: 'text-[11px] tracking-widest font-bold',
    lg: 'text-[13px] tracking-widest font-bold',
    xl: 'text-base tracking-widest font-bold'
  };

  const colorClass = variant === 'white' ? 'text-white' : 'text-[#008080]';
  const subtitleColor = variant === 'white' ? 'text-teal-100' : 'text-[#008080]';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* SVG Emblem matching the cross + leaf mark */}
      <div className={`relative flex items-center justify-center shrink-0 ${iconSizes[size]}`}>
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Medical Cross Base */}
          <path
            d="M 65 35 
               H 105 
               V 65 
               H 135 
               V 105 
               H 105 
               V 135 
               H 65 
               V 105 
               H 35 
               V 65 
               H 65 
               Z"
            stroke={variant === 'white' ? '#FFFFFF' : '#008080'}
            strokeWidth="18"
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="none"
          />

          {/* Overlaid Leaf Design */}
          <path
            d="M 85 170 
               C 70 140, 75 95, 125 70 
               C 155 55, 175 60, 175 60 
               C 175 60, 165 110, 120 145 
               C 95 165, 85 170, 85 170 Z"
            fill={variant === 'white' ? '#FFFFFF' : '#008080'}
          />

          {/* Inner Leaf Vein Cutout / Arc */}
          <path
            d="M 92 155 
               C 105 130, 125 110, 150 95"
            stroke={variant === 'white' ? '#008080' : '#FFFFFF'}
            strokeWidth="10"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {variant !== 'icon' && (
        <div className="flex flex-col justify-center leading-none">
          <span className={`${titleSizes[size]} ${colorClass} uppercase font-sans`}>
            ADIKESH
          </span>
          <span className={`${subtitleSizes[size]} ${subtitleColor} uppercase font-sans mt-0.5`}>
            MULTISPECIALITY HOSPITAL
          </span>
        </div>
      )}
    </div>
  );
};
