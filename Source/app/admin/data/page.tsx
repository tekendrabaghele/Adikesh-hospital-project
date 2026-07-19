import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth/server-user';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import prisma from '@/utils/db';
import { ClientForm } from '@/components/ClientForm';
import { createDepartment, deleteDepartment, createService, deleteService } from './actions';
import Link from 'next/link';

export default async function AdminDataManagementPage() {
  const user = await getUser();

  if (!user || user.role !== 'ADMIN') {
    redirect('/login');
  }

  const [departments, services] = await Promise.all([
    prisma.department.findMany({
      where: { hospital_id: user.hospital_id },
    }),
    prisma.service.findMany({
      where: { hospital_id: user.hospital_id },
    }),
  ]);

  return (
    <div className="container mx-auto p-8 space-y-8 max-w-6xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary">Clinical Data Management</h1>
          <p className="text-muted-foreground">Manage departments and services for the public website</p>
        </div>
        <Link href="/admin/dashboard" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
          Back to Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Departments Section */}
        <div className="space-y-6">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Departments</CardTitle>
            </CardHeader>
            <CardContent>
              {departments.length === 0 ? (
                <p className="text-muted-foreground text-sm mb-4">No departments found.</p>
              ) : (
                <ul className="space-y-3 mb-6">
                  {departments.map((dept) => (
                    <li key={dept.id} className="flex justify-between items-start border-b pb-2">
                      <div>
                        <p className="font-semibold">{dept.name}</p>
                        <p className="text-xs text-muted-foreground">{dept.description}</p>
                      </div>
                      <ClientForm action={deleteDepartment} successMessage="Department deleted">
                        <input type="hidden" name="id" value={dept.id} />
                        <Button variant="ghost" size="sm" className="text-destructive h-8 px-2">Remove</Button>
                      </ClientForm>
                    </li>
                  ))}
                </ul>
              )}

              <div className="bg-muted/30 p-4 rounded-lg">
                <h4 className="font-medium mb-3 text-sm">Add New Department</h4>
                <ClientForm action={createDepartment} successMessage="Department added successfully">
                  <div className="space-y-3">
                    <Input name="name" placeholder="Department Name (e.g. Cardiology)" required />
                    <Input name="description" placeholder="Brief Description" />
                    <Button type="submit" className="w-full">Add Department</Button>
                  </div>
                </ClientForm>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Services Section */}
        <div className="space-y-6">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Services & Pricing</CardTitle>
            </CardHeader>
            <CardContent>
              {services.length === 0 ? (
                <p className="text-muted-foreground text-sm mb-4">No services found.</p>
              ) : (
                <ul className="space-y-3 mb-6">
                  {services.map((service) => (
                    <li key={service.id} className="flex justify-between items-start border-b pb-2">
                      <div>
                        <p className="font-semibold">{service.name} <span className="text-primary font-bold text-sm ml-2">₹{service.price}</span></p>
                        <p className="text-xs text-muted-foreground">{service.description}</p>
                      </div>
                      <ClientForm action={deleteService} successMessage="Service deleted">
                        <input type="hidden" name="id" value={service.id} />
                        <Button variant="ghost" size="sm" className="text-destructive h-8 px-2">Remove</Button>
                      </ClientForm>
                    </li>
                  ))}
                </ul>
              )}

              <div className="bg-muted/30 p-4 rounded-lg">
                <h4 className="font-medium mb-3 text-sm">Add New Service</h4>
                <ClientForm action={createService} successMessage="Service added successfully">
                  <div className="space-y-3">
                    <Input name="name" placeholder="Service Name (e.g. MRI Scan)" required />
                    <Input name="price" type="number" step="0.01" placeholder="Price (₹)" required />
                    <Input name="description" placeholder="Brief Description" />
                    <Button type="submit" className="w-full">Add Service</Button>
                  </div>
                </ClientForm>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
