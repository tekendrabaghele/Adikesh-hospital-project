'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase/config';
import { uploadReport } from './actions';

export function UploadReportForm() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const file = formData.get('file') as File;
    
    if (!file || file.size === 0) {
      setError('Please select a file to upload.');
      return;
    }

    setUploading(true);
    setError('');
    setSuccess('');


    const patientMobile = formData.get('patient_mobile') as string;
    const reportType = formData.get('report_type') as string;

    if (!patientMobile || !reportType) {
      setError('Patient mobile and report type are required.');
      setUploading(false);
      return;
    }

    try {
      // 1. Upload file to Firebase Storage
      const fileRef = ref(storage, `reports/${Date.now()}_${file.name}`);
      
      // ponytail: use simple promise instead of subscription to avoid memory leaks
      setProgress(50); // fake indeterminate progress
      const uploadResult = await uploadBytes(fileRef, file);
      
      // 2. Get Download URL
      const downloadUrl = await getDownloadURL(uploadResult.ref);

      // 3. Save to Database via Server Action
      const actionData = new FormData();
      actionData.append('patient_mobile', patientMobile);
      actionData.append('report_type', reportType);
      actionData.append('file_url', downloadUrl);

      try {
        await uploadReport(actionData);
        setSuccess('Report uploaded successfully!');
        // Reset form
        setProgress(0);
        (e.target as HTMLFormElement).reset();
      } catch (dbErr: any) {
        setError(dbErr.message || 'Failed to save report to database.');
      } finally {
        setUploading(false);
      }
    } catch (err: any) {
      console.error('Upload failed:', err);
      setError(err.message || 'An unexpected error occurred.');
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-sm text-destructive bg-destructive/10 p-2 rounded">{error}</div>}
      {success && <div className="text-sm text-primary bg-primary/10 p-2 rounded">{success}</div>}

      <div className="space-y-2">
        <label htmlFor="patient_mobile" className="text-sm font-medium">
          Patient Mobile Number
        </label>
        <input
          id="patient_mobile"
          name="patient_mobile"
          type="tel"
          required
          placeholder="e.g. 9876543210"
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="report_type" className="text-sm font-medium">
          Report Type
        </label>
        <select
          id="report_type"
          name="report_type"
          required
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">-- Select Type --</option>
          <option value="BLOOD_TEST">Blood Test</option>
          <option value="URINE_TEST">Urine Test</option>
          <option value="X_RAY">X-Ray</option>
          <option value="MRI">MRI</option>
          <option value="CT_SCAN">CT Scan</option>
          <option value="ECG">ECG</option>
          <option value="OTHER">Other</option>
        </select>
      </div>
      <div className="space-y-2">
        <label htmlFor="file" className="text-sm font-medium">
          Report File (PDF/Image)
        </label>
        <input
          id="file"
          name="file"
          type="file"
          accept=".pdf,image/*"
          required
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring file:border-0 file:bg-transparent file:text-sm file:font-medium"
        />
      </div>

      {uploading && (
        <div className="w-full bg-secondary rounded-full h-2.5">
          <div className="bg-primary h-2.5 rounded-full transition-all" style={{ width: `${progress}%` }}></div>
        </div>
      )}

      <Button type="submit" className="w-full" disabled={uploading}>
        {uploading ? 'Uploading...' : 'Upload Report'}
      </Button>
    </form>
  );
}
