import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getServerUser } from '@/lib/auth/server-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import prisma from '@/utils/db';

const REPORT_TYPE_LABELS: Record<string, string> = {
  BLOOD_TEST: 'Blood Test',
  URINE_TEST: 'Urine Test',
  X_RAY:      'X-Ray',
  MRI:        'MRI',
  CT_SCAN:    'CT Scan',
  ECG:        'ECG',
  NOTE:       'Doctor Note',
  OTHER:      'Other',
};

export default async function PatientReportsPage() {
  const user = await getServerUser();
  if (!user || user.role !== 'PATIENT') redirect('/login');

  const reports = await prisma.report.findMany({
    where: { patient_id: user.id, report_type: { not: 'NOTE' } },
    include: { uploader: { select: { name: true } } },
    orderBy: { created_at: 'desc' },
  });

  return (
    <div className="container mx-auto p-8">
      <Card className="max-w-4xl mx-auto mt-8 glass">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-3xl text-primary">My Reports</CardTitle>
            <p className="text-muted-foreground mt-1">
              {user.name} — {reports.length} report{reports.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Link href="/patient/dashboard">
            <Button variant="outline" size="sm">← Dashboard</Button>
          </Link>
        </CardHeader>
        <CardContent>
          {reports.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-4xl mb-4">🧪</p>
              <p className="text-muted-foreground">No reports available yet.</p>
              <p className="text-sm text-muted-foreground mt-1">
                Reports uploaded by the lab will appear here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {reports.map((rep: any) => (
                <li
                  key={rep.id}
                  className="flex flex-wrap justify-between items-center gap-3 py-4"
                >
                  <div>
                    <p className="font-medium">
                      {REPORT_TYPE_LABELS[rep.report_type] ?? rep.report_type}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Uploaded by {rep.uploader.name} &mdash;{' '}
                      {new Date(rep.created_at).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>
                  <a
                    href={rep.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary hover:underline font-medium"
                  >
                    View / Download ↗
                  </a>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
