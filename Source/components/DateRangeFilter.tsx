'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback, useState } from 'react';

export function DateRangeFilter({ defaultFrom, defaultTo }: { defaultFrom?: string, defaultTo?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [from, setFrom] = useState(searchParams.get('from') || defaultFrom || '');
  const [to, setTo] = useState(searchParams.get('to') || defaultTo || '');

  const handleApply = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (from) params.set('from', from);
    else params.delete('from');
    
    if (to) params.set('to', to);
    else params.delete('to');

    router.push(`${pathname}?${params.toString()}`);
  }, [from, to, pathname, router, searchParams]);

  const handleReset = useCallback(() => {
    setFrom('');
    setTo('');
    router.push(pathname);
  }, [pathname, router]);

  return (
    <div className="flex flex-wrap items-center gap-3 bg-card border border-border p-3 rounded-lg shadow-sm w-full xl:w-auto">
      <div className="flex items-center gap-2">
        <label htmlFor="from-date" className="text-sm text-muted-foreground font-medium">From:</label>
        <input 
          id="from-date"
          type="date" 
          value={from} 
          onChange={(e) => setFrom(e.target.value)}
          className="text-sm border border-border rounded-md px-2 py-1.5 bg-background focus:outline-none focus:ring-1 focus:ring-primary h-9"
        />
      </div>
      <div className="flex items-center gap-2">
        <label htmlFor="to-date" className="text-sm text-muted-foreground font-medium">To:</label>
        <input 
          id="to-date"
          type="date" 
          value={to} 
          onChange={(e) => setTo(e.target.value)}
          className="text-sm border border-border rounded-md px-2 py-1.5 bg-background focus:outline-none focus:ring-1 focus:ring-primary h-9"
        />
      </div>
      <div className="flex items-center gap-2 ml-auto">
        <button 
          onClick={handleReset}
          className="text-sm px-3 py-1.5 text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors h-9"
        >
          Reset
        </button>
        <button 
          onClick={handleApply}
          className="text-sm px-4 py-1.5 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors shadow-sm h-9"
        >
          Apply Filter
        </button>
      </div>
    </div>
  );
}
