import { requireRole } from '@/lib/auth/server-user';
import { Card, CardContent } from '@/components/ui/card';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import prisma from '@/utils/db';
import { UploadReportForm } from './UploadReportForm';
import { LabTestManager } from './LabTestManager';
import { Upload, Activity, FileCheck, ExternalLink } from 'lucide-react';

export default async function LabDashboardPage() {
  const user = await requireRole('LAB_TECH');

  const [recentReports, patients, testProfiles] = await Promise.all([
    prisma.report.findMany({
      where: { hospital_id: user.hospital_id, uploaded_by: user.id },
      include: { patient: { select: { name: true, mobile_number: true } } },
      orderBy: { created_at: 'desc' },
      take: 15,
    }),
    prisma.user.findMany({
      where: { hospital_id: user.hospital_id, role: 'PATIENT', status: 'ACTIVE' },
      select: { id: true, name: true, mobile_number: true, email: true },
      orderBy: { name: 'asc' },
    }),
    prisma.labTestProfile.findMany({
      where: { hospital_id: user.hospital_id },
      orderBy: [{ category: 'asc' }, { name: 'asc' }],
    }),
  ]);

  const activeProfiles = testProfiles.filter((p) => p.is_active);

  return (
    <DashboardShell
      title="Lab Technician Dashboard"
      subtitle={`Welcome, ${user.name} — ${user.hospital?.name || 'Adikesh Hospital'}`}
    >
      <Tabs defaultValue="upload" className="space-y-6">
        <TabsList className="bg-card border border-border p-1 h-12 w-full sm:w-auto grid grid-cols-2 sm:inline-flex rounded-xl shadow-sm">
          <TabsTrigger
            value="upload"
            className="flex items-center gap-2 px-6 rounded-lg font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all cursor-pointer"
          >
            <Upload className="h-4 w-4" /> Upload & Attach Reports
          </TabsTrigger>
          <TabsTrigger
            value="catalog"
            className="flex items-center gap-2 px-6 rounded-lg font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all cursor-pointer"
          >
            <Activity className="h-4 w-4" /> Test Profiles & Catalog ({testProfiles.length})
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: UPLOAD REPORT & RECENT UPLOADS */}
        <TabsContent value="upload" className="space-y-6 focus-visible:outline-none">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Upload Form Area */}
            <div className="lg:col-span-7">
              <Card className="bg-card border-border shadow-md rounded-xl overflow-hidden">
                <div className="bg-primary/5 p-6 border-b border-border">
                  <h3 className="font-bold text-lg flex items-center gap-2 text-primary">
                    <FileCheck className="h-5 w-5" /> Upload Patient Medical Report
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Select the exact patient record from the database to guarantee zero data discrepancies.
                  </p>
                </div>
                <CardContent className="p-6">
                  <UploadReportForm 
                    patients={patients.map(p => ({
                      ...p,
                      name: p.name || 'Unnamed Patient',
                      mobile_number: p.mobile_number || 'N/A'
                    }))} 
                    testProfiles={activeProfiles} 
                  />
                </CardContent>
              </Card>
            </div>

            {/* Recent Uploads Area */}
            <div className="lg:col-span-5">
              <Card className="bg-card border-border shadow-md rounded-xl h-full flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="bg-secondary/40 p-6 border-b border-border flex items-center justify-between">
                    <h3 className="font-bold text-base flex items-center gap-2">
                      My Recent Uploads ({recentReports.length})
                    </h3>
                  </div>
                  <CardContent className="p-0">
                    {recentReports.length === 0 ? (
                      <div className="p-8 text-center text-muted-foreground text-sm">
                        No reports uploaded yet in this session.
                      </div>
                    ) : (
                      <ul className="divide-y divide-border/60 max-h-[600px] overflow-y-auto">
                        {recentReports.map((r: any) => (
                          <li
                            key={r.id}
                            className="p-4 hover:bg-muted/30 transition-colors flex justify-between items-center text-sm"
                          >
                            <div className="space-y-0.5">
                              <p className="font-bold text-foreground">{r.patient.name}</p>
                              <p className="text-xs text-muted-foreground font-mono">📱 {r.patient.mobile_number}</p>
                              <p className="text-xs font-semibold text-primary pt-0.5">
                                {r.report_type}
                              </p>
                              <p className="text-[10px] text-muted-foreground">
                                Uploaded on {new Date(r.created_at).toLocaleString()}
                              </p>
                            </div>
                            <a
                              href={`/api/reports/${r.id}/download`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground px-3 py-1.5 rounded-lg transition-all shadow-sm"
                            >
                              <span>View</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </CardContent>
                </div>

                <div className="p-4 bg-muted/20 border-t border-border mt-auto">
                  <form action="/api/auth/logout" method="POST">
                    <Button variant="destructive" type="submit" className="w-full h-9 text-xs font-semibold shadow-sm cursor-pointer">
                      Sign Out of Lab Desk
                    </Button>
                  </form>
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* TAB 2: LAB REPORT CATALOG MANAGER */}
        <TabsContent value="catalog" className="focus-visible:outline-none">
          <LabTestManager testProfiles={testProfiles} />
        </TabsContent>
      </Tabs>
    </DashboardShell>
  );
}
