import { Metadata } from "next";
import prisma from "@/utils/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { unstable_cache } from "next/cache";

export const metadata: Metadata = {
  title: "Announcements | Adikesh Multispeciality Hospital",
  description: "Latest news, health camps, and announcements from Adikesh Hospital.",
};

export const revalidate = 3600;

const getCachedAnnouncements = unstable_cache(
  async () => {
    return prisma.announcement.findMany({
      orderBy: { published_date: 'desc' },
    });
  },
  ['announcements-page', 'en'],
  { revalidate: 3600 }
);

export default async function AnnouncementsPage() {
  const announcements = await getCachedAnnouncements();

  return (
    <div className="container mx-auto px-4 py-24 max-w-4xl">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold mb-4">Announcements</h1>
        <p className="text-xl text-muted-foreground">Latest news, health camps, and updates.</p>
      </div>
      
      {announcements.length === 0 ? (
        <div className="text-center py-12 rounded-lg bg-card border">
          <p className="text-muted-foreground text-lg">No announcements at this time.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {announcements.map((announcement) => (
            <Card key={announcement.id} className="overflow-hidden hover:border-primary/50 transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">{announcement.title}</CardTitle>
                <p className="text-sm font-medium text-muted-foreground mt-1">
                  Published: {new Date(announcement.published_date).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-base leading-relaxed whitespace-pre-wrap">{announcement.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
