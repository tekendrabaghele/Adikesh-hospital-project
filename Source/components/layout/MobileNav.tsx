'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export function MobileNav({ navItems }: { navItems: any[] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button 
        type="button"
        aria-label="Toggle Menu"
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-foreground/70 hover:text-primary transition"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-background border-b shadow-lg z-50">
          <nav className="flex flex-col p-4 space-y-4">
            {navItems.map((item) => (
              <div key={item.label} className="flex flex-col">
                <Link 
                  href={item.href}
                  className="font-semibold text-lg text-foreground/80 pb-2 border-b"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
                {item.dropdown && (
                  <div className="flex flex-col pl-4 pt-2 space-y-2">
                    {item.dropdown.map((drop: any) => (
                      <Link
                        key={drop.label}
                        href={drop.href}
                        className="text-sm text-muted-foreground"
                        onClick={() => setIsOpen(false)}
                      >
                        {drop.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
