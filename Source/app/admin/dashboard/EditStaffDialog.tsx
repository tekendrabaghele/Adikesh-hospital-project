"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClientForm } from "@/components/ClientForm";
import { updateStaff } from "./actions";

export function EditStaffDialog({ staff }: { staff: any }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <button onClick={() => setIsOpen(true)} className="text-xs text-primary hover:underline px-2 group-disabled:opacity-50">
        Edit
      </button>
    );
  }

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="text-xs text-primary hover:underline px-2 group-disabled:opacity-50">
        Edit
      </button>

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-in fade-in">
        <Card className="w-full max-w-md animate-in zoom-in-95">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Edit Staff</CardTitle>
            <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground text-xl">&times;</button>
          </CardHeader>
          <CardContent>
            <ClientForm action={updateStaff} successMessage="Staff updated successfully!" className="space-y-4" onSuccess={() => setIsOpen(false)}>
              <input type="hidden" name="staff_id" value={staff.id} />
              
              <div>
                <label className="text-sm font-medium">Name</label>
                <Input name="name" defaultValue={staff.name} required />
              </div>

              <div>
                <label className="text-sm font-medium">Mobile Number</label>
                <Input name="mobile_number" defaultValue={staff.mobile_number} required />
              </div>

              <div>
                <label className="text-sm font-medium">Role</label>
                <select name="role" defaultValue={staff.role} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="DOCTOR">Doctor</option>
                  <option value="RECEPTIONIST">Receptionist</option>
                  <option value="LAB_TECH">Lab Technician</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">New Password (optional)</label>
                <Input name="password" type="password" placeholder="Leave blank to keep current password" />
              </div>

              <div className="flex justify-end gap-2 mt-6">
                <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit">Save Changes</Button>
              </div>
            </ClientForm>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
