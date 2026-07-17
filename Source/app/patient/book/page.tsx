import { redirect } from "next/navigation";
import { getServerUser } from "@/lib/auth/server-user";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import prisma from "@/utils/db";
import { bookAppointment } from "./actions";
import { ClientForm } from "@/components/ClientForm";

export default async function BookAppointmentPage() {
  const user = await getServerUser();

  if (!user || user.role !== "PATIENT") {
    redirect("/login");
  }

  // ponytail: get all doctors for this hospital
  const doctors = await prisma.user.findMany({
    where: { 
      role: "DOCTOR",
      hospital_id: user.hospital_id,
      status: "ACTIVE"
    },
    select: { id: true, name: true }
  });

  return (
    <div className="container mx-auto p-8">
      <Card className="max-w-md mx-auto mt-8 glass">
        <CardHeader>
          <CardTitle className="text-2xl text-primary">Book Appointment</CardTitle>
        </CardHeader>
        <CardContent>
          <ClientForm action={bookAppointment} successMessage="Appointment booked successfully!" className="space-y-4">
            
            <div className="space-y-2">
              <label htmlFor="doctor_id" className="text-sm font-medium">Select Doctor</label>
              <select 
                id="doctor_id"
                name="doctor_id" 
                required
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">-- Choose a Doctor --</option>
                {doctors.map(doc => (
                  <option key={doc.id} value={doc.id}>Dr. {doc.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="date" className="text-sm font-medium">Date</label>
              <input 
                type="date" 
                id="date" 
                name="date" 
                required 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="time" className="text-sm font-medium">Time</label>
              <input 
                type="time" 
                id="time" 
                name="time" 
                required 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>

            <Button type="submit" className="w-full mt-4 group-disabled:opacity-50">Confirm Booking</Button>
            <a href="/patient/dashboard" className="block text-center text-sm text-muted-foreground mt-2 hover:underline">
              Cancel
            </a>
          </ClientForm>
        </CardContent>
      </Card>
    </div>
  );
}
