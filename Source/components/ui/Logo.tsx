'use client';

import React from 'react';
import { motion } from 'framer-motion';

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

  // Primary: #059669 (Emerald)
  // Accent: #0ea5e9 (Sky Blue)
  const crossColor = variant === 'white' ? '#FFFFFF' : '#0ea5e9';
  const leafColor = variant === 'white' ? '#FFFFFF' : '#059669';
  
  const titleColorClass = variant === 'white' ? 'text-white' : 'text-[#059669]';
  const subtitleColorClass = variant === 'white' ? 'text-white/80' : 'text-slate-500';

  return (
    <motion.div 
      className={`flex items-center gap-3 select-none cursor-pointer group ${className}`}
      whileHover="hover"
      initial="initial"
      animate="animate"
    >
      {/* SVG Emblem matching the cross + leaf mark */}
      <motion.div 
        className={`relative flex items-center justify-center shrink-0 ${iconSizes[size]}`}
        variants={{
          hover: { scale: 1.05 }
        }}
        animate={{ y: [0, -3, 0] }}
        transition={{ 
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          scale: { type: "spring", stiffness: 300, damping: 15 }
        }}
      >
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          {/* Medical Cross Base */}
          <motion.path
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
            stroke={crossColor}
            strokeWidth="18"
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="none"
            animate={{ 
              strokeOpacity: [0.7, 1, 0.7],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Overlaid Leaf Design */}
          <motion.path
            d="M 85 170 
               C 70 140, 75 95, 125 70 
               C 155 55, 175 60, 175 60 
               C 175 60, 165 110, 120 145 
               C 95 165, 85 170, 85 170 Z"
            fill={leafColor}
            animate={{ 
              scale: [1, 1.04, 1], 
              rotate: [0, 3, 0],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: '80% 80%' }}
            variants={{
              initial: { opacity: 0.95 },
              hover: { opacity: 1, scale: 1.1, rotate: 5 }
            }}
          />

          {/* Inner Leaf Vein Cutout / Arc */}
          <motion.path
            d="M 92 155 
               C 105 130, 125 110, 150 95"
            stroke={variant === 'white' ? '#059669' : '#FFFFFF'}
            strokeWidth="10"
            strokeLinecap="round"
            variants={{
              initial: { pathLength: 1 },
              hover: { pathLength: [1, 0.5, 1] }
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </svg>
      </motion.div>

      {variant !== 'icon' && (
        <div className="flex flex-col justify-center leading-none">
          <motion.span 
            className={`${titleSizes[size]} ${titleColorClass} uppercase font-sans`}
            variants={{
              hover: { color: variant === 'white' ? '#FFFFFF' : '#0ea5e9' }
            }}
            transition={{ duration: 0.3 }}
          >
            ADIKESH
          </motion.span>
          <span className={`${subtitleSizes[size]} ${subtitleColorClass} uppercase font-sans mt-0.5`}>
            MULTISPECIALITY HOSPITAL
          </span>
        </div>
      )}
    </motion.div>
  );
};

