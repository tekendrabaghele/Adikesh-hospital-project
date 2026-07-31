'use client';

import { useState, useTransition } from 'react';
import { ClientForm } from '@/components/ClientForm';
import { Button } from '@/components/ui/button';
import { searchPatients, createWalkIn } from './actions';
import { Search, UserCheck, X } from 'lucide-react';

export function WalkInBookingForm({ doctors }: { doctors: { id: string, name: string | null }[] }) {
  const [query, setQuery] = useState('');
  const [isSearching, startTransition] = useTransition();
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<any | null>(null);

  const handleSearch = () => {
    if (query.length < 3) return;
    startTransition(async () => {
      const results = await searchPatients(query);
      setSearchResults(results);
      if (results.length === 0) {
        // If no results, clear selected patient so they can create a new one
        setSelectedPatient(null);
      }
    });
  };

  const handleSelect = (patient: any) => {
    setSelectedPatient(patient);
    setSearchResults([]);
    setQuery('');
  };

  const handleClear = () => {
    setSelectedPatient(null);
    setSearchResults([]);
    setQuery('');
  };

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      {!selectedPatient && (
        <div className="space-y-3">
          <label className="text-sm font-medium">Search Existing Patient (Name, Mobile, or Email)</label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input 
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Enter 3+ characters..."
                className="flex h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <Button onClick={handleSearch} disabled={isSearching || query.length < 3}>
              {isSearching ? 'Searching...' : 'Search'}
            </Button>
          </div>
          
          {searchResults.length > 0 && (
            <div className="border border-border rounded-md overflow-hidden bg-background">
              <ul className="divide-y divide-border">
                {searchResults.map((p) => (
                  <li key={p.id} className="flex justify-between items-center p-3 hover:bg-accent/50">
                    <div>
                      <p className="font-medium text-sm">{p.name || 'Unnamed'} <span className="text-xs text-muted-foreground ml-2">{p.mobile_number}</span></p>
                      <p className="text-xs text-muted-foreground">{p.email || 'No email'} — {p.gender || 'Unknown gender'}, {p.age || 'Unknown age'} yrs</p>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => handleSelect(p)}>Select</Button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {searchResults.length === 0 && query.length >= 3 && !isSearching && (
            <p className="text-sm text-muted-foreground">If not found, fill out the form below to register a new patient.</p>
          )}
        </div>
      )}

      {selectedPatient && (
        <div className="bg-primary/10 border border-primary/20 p-3 rounded-md flex justify-between items-center">
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Booking for: {selectedPatient.name} ({selectedPatient.mobile_number})</span>
          </div>
          <Button variant="ghost" size="sm" onClick={handleClear} className="h-6 px-2 text-xs">
            <X className="w-3 h-3 mr-1" /> Clear
          </Button>
        </div>
      )}

      {/* Booking Form */}
      <ClientForm 
        key={selectedPatient?.id || 'new'} 
        action={createWalkIn} 
        successMessage="Walk-in registered successfully!" 
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border/50"
      >
        <div className="space-y-1 sm:col-span-2">
          <h4 className="font-medium text-sm text-muted-foreground mb-2">Patient Details</h4>
        </div>

        <div className="space-y-1">
          <label htmlFor="name" className="text-sm font-medium">Patient Name *</label>
          <input id="name" name="name" required placeholder="Full name" defaultValue={selectedPatient?.name || ''}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        
        <div className="space-y-1">
          <label htmlFor="mobile" className="text-sm font-medium">Mobile (10 digits) *</label>
          <input id="mobile" name="mobile" type="tel" required placeholder="9876543210" defaultValue={selectedPatient?.mobile_number || query.replace(/\D/g, '') || ''}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>

        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input id="email" name="email" type="email" placeholder="patient@example.com" defaultValue={selectedPatient?.email || ''}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>

        <div className="flex gap-4">
          <div className="space-y-1 flex-1">
            <label htmlFor="gender" className="text-sm font-medium">Gender</label>
            <select id="gender" name="gender" defaultValue={selectedPatient?.gender || ''}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
              <option value="">--</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
          <div className="space-y-1 flex-1">
            <label htmlFor="age" className="text-sm font-medium">Age</label>
            <input id="age" name="age" type="number" min="0" max="150" placeholder="Yrs" defaultValue={selectedPatient?.age || ''}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
        </div>

        <div className="space-y-1 sm:col-span-2 mt-2">
          <h4 className="font-medium text-sm text-muted-foreground mb-2 border-t border-border/50 pt-4">Appointment Details</h4>
        </div>

        <div className="space-y-1 sm:col-span-2">
          <label htmlFor="doctor_id" className="text-sm font-medium">Doctor *</label>
          <select id="doctor_id" name="doctor_id" required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
            <option value="">-- Select Doctor --</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>Dr. {d.name}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="date" className="text-sm font-medium">Date *</label>
          <input id="date" name="date" type="date" required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>

        <div className="space-y-1">
          <label htmlFor="time" className="text-sm font-medium">Time *</label>
          <input id="time" name="time" type="time" required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>

        <div className="sm:col-span-2 mt-4 flex items-end group-disabled:opacity-50">
          <Button type="submit" className="w-full h-11 text-base">Book Walk-In Appointment</Button>
        </div>
      </ClientForm>
    </div>
  );
}
