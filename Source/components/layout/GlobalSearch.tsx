'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, X, User, Activity, Stethoscope, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface SearchResults {
  doctors: { 
    id: string; 
    name: string;
    doctor_profile?: {
      speciality?: string;
      designation?: string;
      image_url?: string;
    }
  }[];
  departments: { id: string; name: string }[];
  services: { id: string; name: string; price: number }[];
}

export function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResults>({ doctors: [], departments: [], services: [] });
  const [isSearching, setIsSearching] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setTimeout(() => {
        setQuery('');
        setResults({ doctors: [], departments: [], services: [] });
      }, 0);
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Debounced Search
  useEffect(() => {
    if (query.trim().length < 1) {
      setTimeout(() => {
        setResults({ doctors: [], departments: [], services: [] });
        setIsSearching(false);
      }, 0);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data);
      } catch (err) {
        console.error("Search failed", err);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <>
      {/* Trigger Button */}
      <button 
        type="button" 
        aria-label="Search" 
        onClick={() => setIsOpen(true)}
        className="p-2 text-foreground/70 hover:text-primary transition bg-accent/50 rounded-full hover:bg-accent"
      >
        <Search className="w-5 h-5" />
      </button>

      {/* Full-screen Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-background/60 backdrop-blur-xl flex flex-col animate-in fade-in duration-300">
          
          {/* Header & Input */}
          <div className="w-full bg-transparent pt-12 pb-6 px-4 md:px-12 flex items-start justify-between gap-8 relative">
            <div className="flex-1 max-w-5xl mx-auto relative flex items-center border-b-2 border-primary/20 pb-4 focus-within:border-primary transition-colors">
              <Search className="w-8 h-8 md:w-10 md:h-10 text-primary absolute left-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for doctors, specialities, or services..."
                className="w-full bg-transparent text-2xl md:text-5xl font-light pl-14 md:pl-16 pr-12 focus:outline-none placeholder:text-muted-foreground/40 text-foreground"
              />
              {isSearching && (
                <Loader2 className="w-6 h-6 md:w-8 md:h-8 animate-spin text-primary absolute right-0" />
              )}
            </div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="p-4 bg-background/40 backdrop-blur-md border border-border/50 rounded-full text-foreground hover:bg-destructive hover:text-destructive-foreground transition-all shrink-0 hover:rotate-90 duration-300 shadow-sm"
            >
              <X className="w-6 h-6 md:w-8 md:h-8" />
            </button>
          </div>

          {/* Results Area */}
          <div className="flex-1 overflow-y-auto px-4 py-8 md:px-12">
            <div className="max-w-5xl mx-auto w-full">
              {query.length >= 1 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 animate-in slide-in-from-bottom-8 duration-500 fade-in">
                  
                  {/* Doctors Column */}
                  <div>
                    <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-primary border-b pb-2">
                      <User className="w-5 h-5" /> Doctors
                    </h3>
                    {results.doctors.length > 0 ? (
                      <ul className="space-y-3">
                        {results.doctors.map((doc) => (
                          <li key={doc.id}>
                            <Link 
                              href={`/doctors/${doc.id}`}
                              onClick={() => setIsOpen(false)}
                              className="flex items-center gap-4 p-4 rounded-xl bg-background/40 backdrop-blur-md border border-border/50 hover:bg-primary hover:text-primary-foreground hover:shadow-lg transition-all group"
                            >
                              {doc.doctor_profile?.image_url ? (
                                <img src={doc.doctor_profile.image_url} alt={doc.name} className="w-12 h-12 rounded-full object-cover shadow-sm group-hover:border-2 group-hover:border-primary-foreground/50 transition-all" />
                              ) : (
                                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold group-hover:text-primary-foreground group-hover:bg-primary-foreground/20">
                                  {doc.name.substring(0,2).toUpperCase()}
                                </div>
                              )}
                              <div>
                                <div className="font-semibold text-lg group-hover:translate-x-1 transition-transform">Dr. {doc.name}</div>
                                <div className="text-sm opacity-80 mt-0.5">
                                  {doc.doctor_profile?.designation || doc.doctor_profile?.speciality || 'Specialist'}
                                </div>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground text-sm italic py-2">No doctors found.</p>
                    )}
                  </div>

                  {/* Specialities Column */}
                  <div>
                    <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-primary border-b pb-2">
                      <Activity className="w-5 h-5" /> Specialities
                    </h3>
                    {results.departments.length > 0 ? (
                      <ul className="space-y-3">
                        {results.departments.map((dept) => (
                          <li key={dept.id}>
                            <Link 
                              href={`/departments`}
                              onClick={() => setIsOpen(false)}
                              className="block p-4 rounded-xl bg-background/40 backdrop-blur-md border border-border/50 hover:bg-primary hover:text-primary-foreground hover:shadow-lg transition-all group"
                            >
                              <div className="font-semibold text-lg group-hover:translate-x-2 transition-transform">{dept.name}</div>
                              <div className="text-sm opacity-70 mt-1">View Department &rarr;</div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground text-sm italic py-2">No specialities found.</p>
                    )}
                  </div>

                  {/* Services Column */}
                  <div>
                    <h3 className="text-lg font-bold flex items-center gap-2 mb-4 text-primary border-b pb-2">
                      <Stethoscope className="w-5 h-5" /> Procedures & Services
                    </h3>
                    {results.services.length > 0 ? (
                      <ul className="space-y-3">
                        {results.services.map((svc) => (
                          <li key={svc.id}>
                            <Link 
                              href={`/services`}
                              onClick={() => setIsOpen(false)}
                              className="block p-4 rounded-xl bg-background/40 backdrop-blur-md border border-border/50 hover:bg-primary hover:text-primary-foreground hover:shadow-lg transition-all group flex justify-between items-center"
                            >
                              <div>
                                <div className="font-semibold text-lg group-hover:translate-x-2 transition-transform">{svc.name}</div>
                                <div className="text-sm opacity-70 mt-1">View Details &rarr;</div>
                              </div>
                              <div className="text-sm font-bold opacity-90 border-l pl-4 border-current/20">₹{svc.price}</div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-muted-foreground text-sm italic py-2">No services found.</p>
                    )}
                  </div>

                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground opacity-50 pt-20">
                  <div className="text-center">
                    <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg">Start typing to search across the hospital...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
