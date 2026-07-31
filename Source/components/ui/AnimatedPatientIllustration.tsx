'use client';

import { motion } from 'framer-motion';

export function AnimatedPatientIllustration() {
  return (
    <div className="relative w-full max-w-lg aspect-square flex items-center justify-center">
      
      {/* Background glowing blob */}
      <motion.div 
        className="absolute w-3/4 h-3/4 bg-primary/20 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.15, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Ripple Rings */}
      {[1, 2, 3].map((ring) => (
        <motion.div
          key={ring}
          className="absolute border border-primary/20 rounded-full"
          style={{ width: '40%', height: '40%' }}
          animate={{
            scale: [1, 2.5],
            opacity: [0.8, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: ring * 1,
            ease: "easeOut",
          }}
        />
      ))}
      
      {/* Central Medical Cross Shield */}
      <motion.div
        className="relative z-10"
        initial={{ y: 0 }}
        animate={{ y: [-12, 12, -12], rotate: [0, 2, -2, 0] }}
        transition={{ y: { duration: 5, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 7, repeat: Infinity, ease: "easeInOut" } }}
      >
        <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-primary drop-shadow-xl bg-white rounded-3xl p-4 shadow-2xl">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="currentColor" className="text-primary/10" stroke="none" />
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12h6" strokeWidth="2" stroke="currentColor" />
          <path d="M12 9v6" strokeWidth="2" stroke="currentColor" />
        </svg>
      </motion.div>

      {/* Orbiting Stethoscope */}
      <motion.div
        className="absolute z-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ width: '100%', height: '100%' }}
      >
        <motion.div 
          className="absolute top-[15%] left-[20%] bg-white p-3 rounded-full shadow-lg text-blue-500 border border-slate-100"
          animate={{ rotate: -360 }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
            <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
            <circle cx="20" cy="10" r="2" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Orbiting Heart Beat */}
      <motion.div
        className="absolute z-20"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ width: '100%', height: '100%' }}
      >
        <motion.div 
          className="absolute bottom-[20%] right-[15%] bg-white p-3 rounded-full shadow-lg text-rose-500 border border-slate-100"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Orbiting Calendar/Appointment */}
      <motion.div
        className="absolute z-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{ width: '100%', height: '100%' }}
      >
        <motion.div 
          className="absolute bottom-[25%] left-[10%] bg-white p-3 rounded-full shadow-lg text-emerald-500 border border-slate-100"
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
            <line x1="16" x2="16" y1="2" y2="6" />
            <line x1="8" x2="8" y1="2" y2="6" />
            <line x1="3" x2="21" y1="10" y2="10" />
            <path d="M8 14h.01" />
            <path d="M12 14h.01" />
            <path d="M16 14h.01" />
            <path d="M8 18h.01" />
            <path d="M12 18h.01" />
            <path d="M16 18h.01" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Orbiting Test Tube / Flask (New) */}
      <motion.div
        className="absolute z-20"
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{ width: '100%', height: '100%' }}
      >
        <motion.div 
          className="absolute top-[10%] right-[25%] bg-white p-3 rounded-full shadow-lg text-purple-500 border border-slate-100"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 2v0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v0" />
            <path d="M14 2v4a2 2 0 0 0 .2.8l5.8 9.2A2 2 0 0 1 20 19H4a2 2 0 0 1-1.7-3l5.8-9.2A2 2 0 0 0 8.3 6V2" />
            <path d="M8 14h8" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Orbiting Pill / Medication (New) */}
      <motion.div
        className="absolute z-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        style={{ width: '100%', height: '100%' }}
      >
        <motion.div 
          className="absolute bottom-[5%] right-[45%] bg-white p-3 rounded-full shadow-lg text-amber-500 border border-slate-100"
          animate={{ rotate: -360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
            <path d="m8.5 8.5 7 7" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Orbiting Clipboard / Records (New) */}
      <motion.div
        className="absolute z-20"
        animate={{ rotate: -360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        style={{ width: '100%', height: '100%' }}
      >
        <motion.div 
          className="absolute top-[35%] left-[5%] bg-white p-3 rounded-full shadow-lg text-indigo-500 border border-slate-100"
          animate={{ rotate: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
            <path d="M9 14h6" />
            <path d="M9 10h6" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Floating Particles (More) */}
      {[
        { w: 6, h: 6, l: '10%', t: '20%', d: 2.5, dl: 0.5 },
        { w: 10, h: 10, l: '85%', t: '15%', d: 3.2, dl: 1.2 },
        { w: 4, h: 4, l: '75%', t: '80%', d: 2.8, dl: 0.2 },
        { w: 8, h: 8, l: '15%', t: '85%', d: 4.1, dl: 1.5 },
        { w: 12, h: 12, l: '90%', t: '50%', d: 3.7, dl: 0.8 },
        { w: 5, h: 5, l: '5%', t: '55%', d: 2.3, dl: 0.1 },
        { w: 9, h: 9, l: '40%', t: '10%', d: 4.5, dl: 1.1 },
        { w: 7, h: 7, l: '60%', t: '90%', d: 3.0, dl: 0.9 },
        { w: 5, h: 5, l: '30%', t: '70%', d: 2.6, dl: 1.7 },
        { w: 11, h: 11, l: '95%', t: '30%', d: 4.8, dl: 2.1 },
        { w: 6, h: 6, l: '20%', t: '40%', d: 2.2, dl: 1.0 },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="absolute bg-primary rounded-full shadow-sm"
          style={{
            width: p.w + 'px',
            height: p.h + 'px',
            left: p.l,
            top: p.t,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, (i % 2 === 0 ? 10 : -10), 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.d,
            repeat: Infinity,
            delay: p.dl,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
