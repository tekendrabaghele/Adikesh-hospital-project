import { redirect } from "next/navigation";
import { getServerUser } from "@/lib/auth/server-user";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function ReceptionistDashboardPage() {
  const user = await getServerUser();

  if (!user || user.role !== "RECEPTIONIST") {
    redirect("/login");
  }

  // ponytail: ultra minimal scaffold.
  return (
    <div className="container mx-auto p-8">
      <Card className="max-w-4xl mx-auto mt-8 glass">
        <CardHeader>
          <CardTitle className="text-3xl text-primary">Reception Portal</CardTitle>
          <p className="text-muted-foreground">Welcome, {user.name}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground">Queue management coming soon.</p>
          <form action="/api/auth/logout" method="POST">
            <Button variant="destructive" type="submit">Logout</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
