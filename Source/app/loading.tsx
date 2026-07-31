import React from 'react';
import { Logo } from '@/components/ui/Logo';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex flex-col items-center animate-pulse duration-1000">
        {/* We can use the 'icon' variant so it acts purely as a spinner, 
            or 'full' variant if we want the text to show. 
            Using 'full' for a complete brand loading experience. */}
        <Logo size="xl" variant="icon" className="mb-4" />
        <p className="text-primary font-semibold tracking-widest uppercase animate-bounce mt-2 text-sm">
          Loading...
        </p>
      </div>
    </div>
  );
}
