import { redirect } from 'next/navigation';
import { getServerUser } from '@/lib/auth/server-user';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import prisma from '@/utils/db';
import { uploadReport } from './actions';

export default async function LabDashboardPage() {
  const user = await getServerUser();

  if (!user || user.role !== 'LAB_TECH') {
    redirect('/login');
  }

  const recentReports = await prisma.report.findMany({
    where: { hospital_id: user.hospital_id, uploaded_by: user.id },
    include: { patient: { select: { name: true } } },
    orderBy: { created_at: 'desc' },
    take: 10,
  });

  return (
    <div className="container mx-auto p-8 space-y-8">
      <Card className="max-w-4xl mx-auto mt-8 glass">
        <CardHeader>
          <CardTitle className="text-3xl text-primary">
            Lab Technician Dashboard
          </CardTitle>
          <p className="text-muted-foreground">
            Welcome, {user.name} — {user.hospital?.name || 'Adikesh Hospital'}
          </p>
        </CardHeader>
        <CardContent className="space-y-8">

          {/* Upload Report Form */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-lg">Upload Patient Report</h3>
              <form action={uploadReport} className="space-y-4">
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
                  {/* ponytail: file_url is a paste-in URL for now; S3 signed upload is IR-2 */}
                  <label htmlFor="file_url" className="text-sm font-medium">
                    Report File URL
                  </label>
                  <input
                    id="file_url"
                    name="file_url"
                    type="url"
                    required
                    placeholder="https://storage.example.com/report.pdf"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <Button type="submit" className="w-full">
                  Upload Report
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Recent Uploads */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4">My Recent Uploads</h3>
              {recentReports.length === 0 ? (
                <p className="text-sm text-muted-foreground">No reports uploaded yet.</p>
              ) : (
                <ul className="space-y-2">
                  {recentReports.map((r: any) => (
                    <li
                      key={r.id}
                      className="flex justify-between items-center border-b border-border pb-2 text-sm"
                    >
                      <div>
                        <p className="font-medium">{r.patient.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {r.report_type} —{' '}
                          {new Date(r.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <a
                        href={r.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline"
                      >
                        View
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <form action="/api/auth/logout" method="POST">
            <Button variant="destructive" type="submit">
              Logout
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
