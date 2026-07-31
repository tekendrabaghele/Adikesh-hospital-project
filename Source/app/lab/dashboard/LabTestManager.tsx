'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Edit2, Trash2, CheckCircle2, XCircle, Search, Activity, Clock, IndianRupee, FileText } from 'lucide-react';
import { createLabTestProfile, updateLabTestProfile, toggleLabTestProfileStatus, deleteLabTestProfile } from './actions';

interface LabTestProfile {
  id: string;
  name: string;
  code: string | null;
  category: string;
  essential_features: string | null;
  price: number | null;
  turnaround_time: string | null;
  is_active: boolean;
}

interface LabTestManagerProps {
  testProfiles: LabTestProfile[];
}

const CATEGORIES = [
  'Blood Test (Hematology)',
  'Biochemistry',
  'Pathology',
  'Microbiology & Serology',
  'Radiology & Imaging (X-Ray, MRI, CT)',
  'Cardiology (ECG, Echo)',
  'Urine & Stool Analysis',
  'Specialized Diagnostics',
  'Other',
];

export function LabTestManager({ testProfiles }: LabTestManagerProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingProfile, setEditingProfile] = useState<LabTestProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('ALL');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        await createLabTestProfile(formData);
        setSuccess('Lab test profile created successfully!');
        setIsAdding(false);
        (e.target as HTMLFormElement).reset();
      } catch (err: any) {
        setError(err.message || 'Failed to create lab test profile.');
      }
    });
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingProfile) return;
    setError('');
    setSuccess('');
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      try {
        await updateLabTestProfile(editingProfile.id, formData);
        setSuccess('Lab test profile updated successfully!');
        setEditingProfile(null);
      } catch (err: any) {
        setError(err.message || 'Failed to update lab test profile.');
      }
    });
  };

  const handleToggleStatus = (id: string, currentStatus: boolean) => {
    startTransition(async () => {
      try {
        await toggleLabTestProfileStatus(id, currentStatus);
      } catch (err: any) {
        setError(err.message || 'Failed to toggle status.');
      }
    });
  };

  const handleDelete = (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to remove "${name}" from the test catalog?`)) return;
    startTransition(async () => {
      try {
        await deleteLabTestProfile(id);
        setSuccess('Lab test profile removed.');
      } catch (err: any) {
        setError(err.message || 'Failed to remove test profile.');
      }
    });
  };

  const filteredProfiles = testProfiles.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.code && p.code.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.essential_features && p.essential_features.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategoryFilter === 'ALL' || p.category === selectedCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  const uniqueCategories = Array.from(new Set(testProfiles.map((p) => p.category)));

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-primary/5 p-4 rounded-xl border border-primary/20">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            Lab Test Catalog & Profiles
          </h2>
          <p className="text-sm text-muted-foreground">
            Configure offered lab reports, test codes, pricing, and essential diagnostic parameters.
          </p>
        </div>
        {!isAdding && !editingProfile && (
          <Button
            type="button"
            onClick={() => {
              setIsAdding(true);
              setError('');
              setSuccess('');
            }}
            className="flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
          >
            <Plus className="h-4 w-4" /> Add New Test Profile
          </Button>
        )}
      </div>

      {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg border border-destructive/20 font-medium">{error}</div>}
      {success && <div className="text-sm text-primary bg-primary/10 p-3 rounded-lg border border-primary/20 font-medium">{success}</div>}

      {/* Add New Test Form */}
      {isAdding && (
        <Card className="border-primary/30 shadow-lg bg-card/50 backdrop-blur-sm animate-in fade-in zoom-in-95 duration-200">
          <CardHeader className="bg-primary/5 border-b border-border pb-4">
            <CardTitle className="text-lg font-semibold text-primary">Create New Lab Report Profile</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Test Name *
                  </label>
                  <input
                    name="name"
                    required
                    placeholder="e.g. Complete Blood Count (CBC) with ESR"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Test Code / SKU
                  </label>
                  <input
                    name="code"
                    placeholder="e.g. HEM-001"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary font-mono text-xs uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Category *
                  </label>
                  <select
                    name="category"
                    required
                    defaultValue={CATEGORIES[0]}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Price (INR ₹)
                  </label>
                  <input
                    name="price"
                    type="number"
                    step="0.01"
                    placeholder="e.g. 450"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Turnaround Time
                  </label>
                  <input
                    name="turnaround_time"
                    placeholder="e.g. 6 Hours / Same Day"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5" />
                  Essential Features & Parameters Covered
                </label>
                <textarea
                  name="essential_features"
                  rows={3}
                  placeholder="Describe key parameters checked (e.g. RBC, WBC, Hb, Platelets), fasting instructions (e.g. 10-12 hrs fasting required), or clinical purpose..."
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAdding(false)}
                  disabled={isPending}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isPending} className="px-6 font-semibold shadow-sm">
                  {isPending ? 'Saving...' : 'Save Test Profile'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Edit Test Form */}
      {editingProfile && (
        <Card className="border-amber-500/30 shadow-lg bg-card/50 backdrop-blur-sm animate-in fade-in zoom-in-95 duration-200">
          <CardHeader className="bg-amber-500/10 border-b border-border pb-4">
            <CardTitle className="text-lg font-semibold text-amber-700 dark:text-amber-400 flex items-center gap-2">
              <Edit2 className="h-4 w-4" /> Edit Profile: {editingProfile.name}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <form onSubmit={handleUpdate} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Test Name *
                  </label>
                  <input
                    name="name"
                    required
                    defaultValue={editingProfile.name}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Test Code / SKU
                  </label>
                  <input
                    name="code"
                    defaultValue={editingProfile.code || ''}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary font-mono text-xs uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Category *
                  </label>
                  <select
                    name="category"
                    required
                    defaultValue={editingProfile.category}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {Array.from(new Set([...CATEGORIES, editingProfile.category])).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Price (INR ₹)
                  </label>
                  <input
                    name="price"
                    type="number"
                    step="0.01"
                    defaultValue={editingProfile.price !== null ? editingProfile.price : ''}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Turnaround Time
                  </label>
                  <input
                    name="turnaround_time"
                    defaultValue={editingProfile.turnaround_time || ''}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5" />
                  Essential Features & Parameters Covered
                </label>
                <textarea
                  name="essential_features"
                  rows={3}
                  defaultValue={editingProfile.essential_features || ''}
                  className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingProfile(null)}
                  disabled={isPending}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isPending} className="px-6 font-semibold bg-amber-600 hover:bg-amber-700 text-white shadow-sm">
                  {isPending ? 'Updating...' : 'Update Test Profile'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-card p-3 rounded-lg border border-border shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search test name, code, or feature..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-muted-foreground font-medium whitespace-nowrap">Filter Category:</span>
          <select
            value={selectedCategoryFilter}
            onChange={(e) => setSelectedCategoryFilter(e.target.value)}
            className="flex h-9 w-full sm:w-60 rounded-md border border-input bg-background px-3 py-1 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="ALL">All Categories ({testProfiles.length})</option>
            {uniqueCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Test Profiles List */}
      {filteredProfiles.length === 0 ? (
        <Card className="p-8 text-center bg-card/30 border-dashed">
          <p className="text-muted-foreground font-medium">No lab test profiles found in catalog.</p>
          <p className="text-xs text-muted-foreground mt-1">Click &quot;Add New Test Profile&quot; to start building your hospital&apos;s diagnostic offerings.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProfiles.map((profile) => (
            <Card
              key={profile.id}
              className={`transition-all hover:shadow-md border ${
                profile.is_active
                  ? 'bg-card border-border hover:border-primary/40'
                  : 'bg-muted/40 border-border/50 opacity-60'
              }`}
            >
              <CardContent className="p-5 flex flex-col justify-between h-full space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-primary/10 text-primary mb-1">
                        {profile.category}
                      </span>
                      <h3 className="font-bold text-base leading-snug flex items-center gap-2">
                        {profile.name}
                        {profile.code && (
                          <span className="font-mono text-xs px-1.5 py-0.2 bg-secondary text-secondary-foreground rounded border border-border/50 font-normal">
                            {profile.code}
                          </span>
                        )}
                      </h3>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${
                        profile.is_active
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                          : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                      }`}
                    >
                      {profile.is_active ? (
                        <>
                          <CheckCircle2 className="h-3 w-3" /> Active
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3 w-3" /> Inactive
                        </>
                      )}
                    </span>
                  </div>

                  {profile.essential_features ? (
                    <div className="bg-secondary/40 p-3 rounded-lg text-xs space-y-1 border border-border/40">
                      <p className="font-semibold text-foreground/80 flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                        <FileText className="h-3 w-3 text-primary" /> Essential Diagnostic Features
                      </p>
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{profile.essential_features}</p>
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground italic">No essential features documented.</p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border/50 text-xs text-muted-foreground">
                  <div className="flex items-center gap-3">
                    {profile.price !== null && (
                      <span className="font-semibold text-foreground flex items-center gap-0.5">
                        <IndianRupee className="h-3.5 w-3.5 text-emerald-600" />
                        {profile.price.toFixed(2)}
                      </span>
                    )}
                    {profile.turnaround_time && (
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-primary" />
                        {profile.turnaround_time}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleStatus(profile.id, profile.is_active)}
                      disabled={isPending}
                      className="h-7 px-2 text-[11px]"
                      title={profile.is_active ? 'Deactivate Test' : 'Activate Test'}
                    >
                      {profile.is_active ? 'Disable' : 'Enable'}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setEditingProfile(profile);
                        setIsAdding(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      disabled={isPending}
                      className="h-7 px-2 text-[11px] text-amber-600 hover:text-amber-700 hover:bg-amber-500/10"
                    >
                      <Edit2 className="h-3 w-3 mr-1" /> Edit
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(profile.id, profile.name)}
                      disabled={isPending}
                      className="h-7 px-2 text-[11px] text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
