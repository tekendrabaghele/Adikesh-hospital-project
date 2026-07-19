import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth/server-user';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import prisma from '@/utils/db';
import { ClientForm } from '@/components/ClientForm';
import { createAnnouncement, deleteAnnouncement } from './actions';
import Link from 'next/link';

export default async function AdminAnnouncementsPage() {
  const user = await getUser();

  if (!user || user.role !== 'ADMIN') {
    redirect('/login');
  }

  const announcements = await prisma.announcement.findMany({
    where: { hospital_id: user.hospital_id },
    orderBy: { published_date: 'desc' },
  });

  return (
    <div className="container mx-auto p-8 space-y-8 max-w-4xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary">Manage Announcements</h1>
          <p className="text-muted-foreground">Post updates and news for the hospital.</p>
        </div>
        <Link href="/admin/dashboard" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
          Back to Dashboard
        </Link>
      </div>

      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle>Post New Announcement</CardTitle>
        </CardHeader>
        <CardContent>
          <ClientForm action={createAnnouncement} successMessage="Announcement posted successfully">
            <div className="space-y-4">
              <Input name="title" placeholder="Announcement Title" required />
              <textarea
                name="content"
                rows={4}
                required
                placeholder="Details of the announcement..."
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button type="submit" className="w-full">Publish Announcement</Button>
            </div>
          </ClientForm>
        </CardContent>
      </Card>

      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle>Recent Announcements</CardTitle>
        </CardHeader>
        <CardContent>
          {announcements.length === 0 ? (
            <p className="text-muted-foreground text-sm">No announcements published yet.</p>
          ) : (
            <ul className="space-y-4">
              {announcements.map((ann) => (
                <li key={ann.id} className="border border-border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold">{ann.title}</h3>
                      <p className="text-xs text-muted-foreground">{new Date(ann.published_date).toLocaleDateString()}</p>
                    </div>
                    <ClientForm action={deleteAnnouncement} successMessage="Announcement deleted">
                      <input type="hidden" name="id" value={ann.id} />
                      <Button variant="ghost" size="sm" className="text-destructive h-8 px-2">Delete</Button>
                    </ClientForm>
                  </div>
                  <p className="text-sm whitespace-pre-wrap">{ann.content}</p>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
