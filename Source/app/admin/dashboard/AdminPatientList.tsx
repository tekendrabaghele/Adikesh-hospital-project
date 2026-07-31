'use client';

import { useState, useEffect } from 'react';
import { ClientForm } from '@/components/ClientForm';
import { removeStaff, updatePatient, searchPatientsAction } from './actions.server';
import { Input } from '@/components/ui/input';
import { Phone, ChevronDown, ChevronUp, Mail, Calendar, Loader2, Filter } from 'lucide-react';
import { DateRangeFilter } from '@/components/DateRangeFilter';

export function AdminPatientList({ patients }: { patients: any[] }) {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showFilter, setShowFilter] = useState(false);

  // Inline debounce
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    async function performSearch() {
      if (!debouncedSearch) {
        setSearchResults([]);
        return;
      }
      setIsSearching(true);
      try {
        const results = await searchPatientsAction(debouncedSearch);
        setSearchResults(results);
      } catch (e) {
        console.error(e);
      } finally {
        setIsSearching(false);
      }
    }
    performSearch();
  }, [debouncedSearch]);

  const displayList = search ? searchResults : patients;

  return (
    <div className="space-y-4">
      
      {/* Search and Filter Header */}
      <div className="flex flex-wrap items-center gap-4 bg-accent/10 p-2 rounded-xl">
        <div className="flex-1 max-w-sm relative">
          <Input
            type="search"
            placeholder="Search patients by name or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-background pr-10 text-sm h-9"
          />
          {isSearching && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
            </div>
          )}
        </div>
        <button 
          onClick={() => setShowFilter(!showFilter)}
          className={`flex items-center gap-2 px-4 py-1.5 border rounded-lg text-sm font-medium transition-colors shadow-sm h-9 ${showFilter ? 'bg-primary text-primary-foreground border-primary' : 'bg-background border-border text-foreground hover:bg-accent'}`}
        >
          <Filter className="w-4 h-4" />
          Filter by Date
        </button>
      </div>

      {showFilter && (
        <div className="animate-in slide-in-from-top-2 fade-in duration-200">
          <DateRangeFilter />
        </div>
      )}

      {!search && displayList.length === 0 ? (
        <div className="border border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center text-center bg-background">
          <p className="text-sm text-muted-foreground font-medium">
            No patients to display.
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Search for a patient by name above, or select a Date Range filter at the top of the dashboard.
          </p>
        </div>
      ) : search && displayList.length === 0 && !isSearching ? (
        <p className="text-sm text-muted-foreground mb-4">No matching patients found.</p>
      ) : (
        <ul className="space-y-4 mt-4">
          {displayList.map((p: any) => {
            const isExpanded = expandedId === p.id;
            return (
              <li
                key={p.id}
                className="border border-border rounded-xl bg-card overflow-hidden transition-all"
              >
                {/* Header Row */}
                <div 
                  className="p-4 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => setExpandedId(isExpanded ? null : p.id)}
                >
                  <div className="flex-1 min-w-[200px]">
                    <p className="font-semibold text-lg">{p.name}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mt-1">
                      {p.mobile_number && (
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {p.mobile_number}
                        </span>
                      )}
                      {p.email && (
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {p.email}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <span className="text-xs flex items-center gap-1 text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      Reg: {new Date(p.created_at).toLocaleDateString()}
                    </span>
                    <button className="text-muted-foreground hover:text-primary transition-colors p-1">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Details Pane */}
                {isExpanded && (
                  <div className="p-4 border-t border-border bg-accent/20 animate-in slide-in-from-top-2 duration-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Edit Form */}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">Edit Details</p>
                        <ClientForm
                          action={updatePatient}
                          successMessage="Patient details updated"
                          disableOnSubmit={false}
                          className="space-y-4"
                        >
                          <input type="hidden" name="patient_id" value={p.id} />
                          
                          <div className="space-y-1">
                            <label className="text-xs font-medium text-muted-foreground">Full Name</label>
                            <Input name="name" defaultValue={p.name} required />
                          </div>
                          
                          <div className="space-y-1">
                            <label className="text-xs font-medium text-muted-foreground">Mobile Number</label>
                            <Input name="mobile_number" defaultValue={p.mobile_number || ''} required />
                          </div>
                          
                          <div className="space-y-1">
                            <label className="text-xs font-medium text-muted-foreground">Email</label>
                            <Input name="email" type="email" defaultValue={p.email || ''} />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-xs font-medium text-muted-foreground">Gender</label>
                              <select name="gender" defaultValue={p.gender || ''} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                                <option value="">--</option>
                                <option value="MALE">Male</option>
                                <option value="FEMALE">Female</option>
                                <option value="OTHER">Other</option>
                              </select>
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-medium text-muted-foreground">Age</label>
                              <Input name="age" type="number" min="0" max="150" defaultValue={p.age || ''} />
                            </div>
                          </div>

                          <div className="pt-2">
                            <button
                              type="submit"
                              className="text-sm bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors shadow-sm w-full md:w-auto"
                            >
                              Save Changes
                            </button>
                          </div>
                        </ClientForm>
                      </div>

                      {/* Danger Zone */}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">Danger Zone</p>
                        <div className="border border-destructive/20 bg-destructive/5 rounded-lg p-4">
                          <p className="text-sm text-foreground mb-4">
                            Removing this patient will permanently delete their account, all past appointments, and associated lab reports. This action cannot be undone.
                          </p>
                          <ClientForm action={removeStaff} successMessage="Patient removed permanently">
                            <input type="hidden" name="staff_id" value={p.id} />
                            <button 
                              type="submit" 
                              className="text-sm bg-destructive text-destructive-foreground px-4 py-2 rounded-md hover:bg-destructive/90 transition-colors shadow-sm w-full md:w-auto font-medium"
                              onClick={(e) => {
                                if(!confirm('Are you absolutely sure you want to delete this patient and all their records?')) {
                                  e.preventDefault();
                                }
                              }}
                            >
                              Delete Patient Record
                            </button>
                          </ClientForm>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
