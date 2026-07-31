'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { uploadReport } from './actions';
import { Search, UserCheck, FileText, CheckCircle2, AlertCircle, Clock, IndianRupee, X } from 'lucide-react';

interface PatientOption {
  id: string;
  name: string;
  mobile_number: string;
  email: string | null;
}

interface TestProfileOption {
  id: string;
  name: string;
  code: string | null;
  category: string;
  essential_features: string | null;
  price: number | null;
  turnaround_time: string | null;
}

interface UploadReportFormProps {
  patients: PatientOption[];
  testProfiles: TestProfileOption[];
}

export function UploadReportForm({ patients = [], testProfiles = [] }: UploadReportFormProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Patient selection state
  const [patientSearch, setPatientSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<PatientOption | null>(null);
  const [showPatientDropdown, setShowPatientDropdown] = useState(false);

  // Test Profile selection state
  const [selectedTestName, setSelectedTestName] = useState('');
  const [customTestName, setCustomTestName] = useState('');

  // Filter patients by name or mobile
  const filteredPatients = useMemo(() => {
    if (!patientSearch.trim()) return patients.slice(0, 8); // show top 8 by default
    const query = patientSearch.toLowerCase().trim();
    return patients
      .filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.mobile_number.includes(query) ||
          (p.email && p.email.toLowerCase().includes(query))
      )
      .slice(0, 10);
  }, [patients, patientSearch]);

  // Find currently selected test profile object
  const activeTestProfile = useMemo(() => {
    return testProfiles.find((p) => p.name === selectedTestName);
  }, [testProfiles, selectedTestName]);

  // Group test profiles by category
  const groupedProfiles = useMemo(() => {
    const map: Record<string, TestProfileOption[]> = {};
    testProfiles.forEach((p) => {
      if (!map[p.category]) map[p.category] = [];
      map[p.category].push(p);
    });
    return map;
  }, [testProfiles]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const file = formData.get('file') as File;

    if (!file || file.size === 0) {
      setError('Please select a file to upload.');
      return;
    }

    if (!selectedPatient) {
      setError('Please select a patient from the database to avoid data discrepancy.');
      return;
    }

    const reportTypeToSave = selectedTestName === 'OTHER_CUSTOM' ? customTestName.trim() : selectedTestName;
    if (!reportTypeToSave) {
      setError('Please select or specify the Report Type.');
      return;
    }

    setUploading(true);
    setError('');
    setSuccess('');

    try {
      setProgress(20);
      
      const actionData = new FormData();
      actionData.append('patient_id', selectedPatient.id);
      actionData.append('patient_mobile', selectedPatient.mobile_number);
      actionData.append('report_type', reportTypeToSave);
      actionData.append('file', file); // Append actual File object

      setProgress(50);
      await uploadReport(actionData);
      
      setProgress(100);
      setSuccess(`Successfully uploaded "${reportTypeToSave}" for patient ${selectedPatient.name}!`);
      
      // Reset form
      setSelectedPatient(null);
      setPatientSearch('');
      setSelectedTestName('');
      setCustomTestName('');
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setProgress(0), 1500);
      
    } catch (err: any) {
      console.error('Upload failed:', err);
      setError(err.message || 'An unexpected error occurred during storage upload.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-lg border border-destructive/20 font-medium">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20 font-medium">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* STEP 1: EXACT PATIENT SELECTION */}
      <div className="space-y-2">
        <label className="text-sm font-semibold flex items-center justify-between">
          <span>1. Select Patient (Exact Matching) *</span>
          {selectedPatient && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setSelectedPatient(null)}
              className="h-6 px-2 text-xs text-muted-foreground hover:text-destructive flex items-center gap-1"
            >
              <X className="h-3 w-3" /> Change Patient
            </Button>
          )}
        </label>

        {!selectedPatient ? (
          <div className="relative">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search patient by name, mobile number (e.g. 9876...), or email..."
                value={patientSearch}
                onChange={(e) => {
                  setPatientSearch(e.target.value);
                  setShowPatientDropdown(true);
                }}
                onFocus={() => setShowPatientDropdown(true)}
                className="flex h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
              />
            </div>

            {/* Dropdown list of patients */}
            {showPatientDropdown && (
              <Card className="absolute z-50 mt-1 w-full max-h-60 overflow-y-auto shadow-xl border-primary/20 bg-popover text-popover-foreground animate-in fade-in zoom-in-95 duration-150">
                <div className="p-1.5 divide-y divide-border/40">
                  {filteredPatients.length === 0 ? (
                    <div className="p-3 text-center text-xs text-muted-foreground">
                      No matching patient found in hospital database. Ensure patient is registered.
                    </div>
                  ) : (
                    filteredPatients.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setSelectedPatient(p);
                          setShowPatientDropdown(false);
                          setPatientSearch('');
                          setError('');
                        }}
                        className="w-full text-left p-2.5 hover:bg-primary/10 rounded transition-colors flex items-center justify-between text-sm group"
                      >
                        <div>
                          <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {p.name}
                          </p>
                          <p className="text-xs text-muted-foreground flex items-center gap-2 mt-0.5">
                            <span className="font-mono">📱 {p.mobile_number}</span>
                            {p.email && <span>✉️ {p.email}</span>}
                          </p>
                        </div>
                        <span className="text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity bg-primary/10 px-2 py-1 rounded">
                          Select
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </Card>
            )}
          </div>
        ) : (
          /* Selected Patient Badge / Confirmation Card */
          <div className="bg-primary/10 border border-primary/30 p-3.5 rounded-lg flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                <UserCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground flex items-center gap-2">
                  {selectedPatient.name}
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider border border-emerald-500/20">
                    Exact Match Confirmed
                  </span>
                </p>
                <p className="text-xs text-muted-foreground font-mono mt-0.5">
                  Mobile: {selectedPatient.mobile_number} {selectedPatient.email && `| Email: ${selectedPatient.email}`}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* STEP 2: TEST REPORT TYPE SELECTION */}
      <div className="space-y-2">
        <label htmlFor="report_type_select" className="text-sm font-semibold flex items-center justify-between">
          <span>2. Select Lab Test / Report Type *</span>
          {testProfiles.length === 0 && (
            <span className="text-xs text-amber-600 font-normal">Catalog empty. Use Tab 2 to add tests.</span>
          )}
        </label>
        <select
          id="report_type_select"
          value={selectedTestName}
          onChange={(e) => {
            setSelectedTestName(e.target.value);
            setError('');
          }}
          required
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm font-medium"
        >
          <option value="">-- Choose from Hospital Lab Catalog --</option>
          {Object.entries(groupedProfiles).map(([category, profiles]) => (
            <optgroup key={category} label={category}>
              {profiles.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} {p.code ? `(${p.code})` : ''} {p.price ? `— ₹${p.price}` : ''}
                </option>
              ))}
            </optgroup>
          ))}
          <optgroup label="Custom / Fallback">
            <option value="OTHER_CUSTOM">Other / Custom Unlisted Test...</option>
          </optgroup>
        </select>

        {/* Custom Test Name Input if OTHER_CUSTOM selected */}
        {selectedTestName === 'OTHER_CUSTOM' && (
          <div className="pt-2 animate-in fade-in duration-150">
            <input
              type="text"
              placeholder="Enter custom lab report type title..."
              value={customTestName}
              onChange={(e) => setCustomTestName(e.target.value)}
              required
              className="flex h-10 w-full rounded-md border border-primary bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
            />
          </div>
        )}

        {/* ESSENTIAL FEATURES INFO BOX (Fulfilling Req 2) */}
        {activeTestProfile && (
          <Card className="bg-secondary/40 border-primary/20 p-4 mt-2.5 rounded-lg animate-in fade-in duration-200 shadow-inner">
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-border/50 pb-2">
                <span className="font-bold text-primary flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                  <FileText className="h-3.5 w-3.5" /> Essential Diagnostic Features & Parameters
                </span>
                <div className="flex items-center gap-3 text-muted-foreground font-medium">
                  {activeTestProfile.price !== null && (
                    <span className="flex items-center gap-0.5 text-foreground font-bold">
                      <IndianRupee className="h-3.5 w-3.5 text-emerald-600" />
                      {activeTestProfile.price.toFixed(2)}
                    </span>
                  )}
                  {activeTestProfile.turnaround_time && (
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-primary" />
                      {activeTestProfile.turnaround_time}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-foreground/90 leading-relaxed text-sm whitespace-pre-line pt-1">
                {activeTestProfile.essential_features || 'No clinical parameters documented for this test profile.'}
              </p>
            </div>
          </Card>
        )}
      </div>

      {/* STEP 3: REPORT FILE UPLOAD */}
      <div className="space-y-2">
        <label htmlFor="file" className="text-sm font-semibold">
          3. Attach Report File (PDF or Image) *
        </label>
        <div className="border-2 border-dashed border-input hover:border-primary/50 transition-colors rounded-lg p-4 bg-background/50">
          <input
            id="file"
            name="file"
            type="file"
            accept=".pdf,image/*"
            required
            className="flex w-full text-sm text-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 cursor-pointer"
          />
          <p className="text-[11px] text-muted-foreground mt-2">
            Supported formats: PDF reports, X-Ray / MRI scans (JPEG/PNG). Max size: 15MB.
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      {uploading && (
        <div className="space-y-1.5 animate-in fade-in duration-150">
          <div className="flex justify-between text-xs font-semibold text-muted-foreground">
            <span>Uploading to Secure Decentralized Storage (Storj)...</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-primary h-2.5 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}

      <Button
        type="submit"
        className="w-full h-11 text-base font-bold shadow-md hover:shadow-lg transition-all"
        disabled={uploading || !selectedPatient || !selectedTestName}
      >
        {uploading ? 'Uploading Report & Syncing Database...' : 'Upload & Attach Report to Patient'}
      </Button>
    </form>
  );
}
