import { redirect } from "next/navigation";
import { getServerUser } from "@/lib/auth/server-user";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function LabDashboardPage() {
  const user = await getServerUser();

  if (!user || user.role !== "LAB_TECH") {
    redirect("/login");
  }

  return (
    <div className="container mx-auto p-8 space-y-8">
      <Card className="max-w-4xl mx-auto mt-8 glass">
        <CardHeader>
          <CardTitle className="text-3xl text-primary">Lab Technician Dashboard</CardTitle>
          <p className="text-muted-foreground">Welcome, {user.name}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <p>This is the portal for uploading and managing patient reports. Coming soon.</p>
          <form action="/api/auth/logout" method="POST">
            <Button variant="destructive" type="submit">Logout</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
