import { redirect } from "next/navigation";
import { getServerUser } from "@/lib/auth/server-user";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import prisma from "@/utils/db";
import { bookAppointment } from "./actions";
import { ClientForm } from "@/components/ClientForm";

export default async function BookAppointmentPage(props: { searchParams?: Promise<{ success?: string }> }) {
  const searchParams = await props.searchParams;
  const isSuccess = searchParams?.success === '1';

  // ponytail: get the default hospital
  const hospital = await prisma.hospital.findFirst();
  
  // ponytail: get all doctors for this hospital
  const doctors = hospital ? await prisma.user.findMany({
    where: { 
      role: "DOCTOR",
      hospital_id: hospital.id,
      status: "ACTIVE"
    },
    select: { id: true, name: true }
  }) : [];

  return (
    <div className="container mx-auto p-8">
      <Card className="max-w-md mx-auto mt-8 glass">
        <CardHeader>
          <CardTitle className="text-2xl text-primary">Book Appointment</CardTitle>
        </CardHeader>
        <CardContent>
          {isSuccess ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h2 className="text-2xl font-bold text-green-700">Appointment Requested!</h2>
              <p className="text-muted-foreground">Your appointment has been successfully requested. Our team will confirm it shortly.</p>
              <p className="text-sm">You can view your appointment status and access future reports by registering an account with the email address you just provided.</p>
              <div className="pt-4">
                <a href="/" className="inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background hover:bg-accent hover:text-accent-foreground">
                  Return to Home
                </a>
              </div>
            </div>
          ) : (
            <ClientForm action={bookAppointment} successMessage="Requesting appointment..." className="space-y-4">
              
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                <input id="name" name="name" required placeholder="John Doe"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                <input id="email" name="email" type="email" required placeholder="john@example.com"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>

              <div className="space-y-2">
                <label htmlFor="mobile" className="text-sm font-medium">Mobile Number (10 digits)</label>
                <input id="mobile" name="mobile" type="tel" pattern="\d{10}" required placeholder="9876543210"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              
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

              <Button type="submit" className="w-full mt-4 group-disabled:opacity-50">Request Appointment</Button>
              <a href="/" className="block text-center text-sm text-muted-foreground mt-2 hover:underline">
                Cancel
              </a>
            </ClientForm>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
