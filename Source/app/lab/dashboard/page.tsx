import { requireRole } from '@/lib/auth/server-user';
import { Card, CardContent } from '@/components/ui/card';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { Button } from '@/components/ui/button';
import prisma from '@/utils/db';
import { UploadReportForm } from './UploadReportForm';

export default async function LabDashboardPage() {
  const user = await requireRole('LAB_TECH');

  const recentReports = await prisma.report.findMany({
    where: { hospital_id: user.hospital_id, uploaded_by: user.id },
    include: { patient: { select: { name: true } } },
    orderBy: { created_at: 'desc' },
    take: 10,
  });

  return (
    <DashboardShell
      title="Lab Technician Dashboard"
      subtitle={`Welcome, ${user.name} — ${user.hospital?.name || 'Adikesh Hospital'}`}
    >

          {/* Upload Report Form */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-lg">Upload Patient Report</h3>
              <UploadReportForm />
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
    </DashboardShell>
  );
}
