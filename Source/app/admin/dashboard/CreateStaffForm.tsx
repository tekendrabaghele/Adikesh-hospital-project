"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function CreateStaffForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error || "Failed to create user");
      }

      router.refresh();
      (e.target as HTMLFormElement).reset();
      toast.success("Staff member created successfully!");
    } catch (err: any) {
      toast.error(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-sm">
      <Input name="name" placeholder="Full Name" required minLength={2} maxLength={100} />
      <Input name="email" type="email" placeholder="Email Address" required />
      <div className="space-y-1">
        <Input name="mobile_number" placeholder="Mobile Number (10 digits)" required pattern="\d{10}" title="Exactly 10 digits" />
      </div>
      <div className="space-y-1">
        <Input name="password" type="password" placeholder="Temporary Password" required minLength={12} />
        <p className="text-[10px] text-muted-foreground leading-tight">Must be ≥ 12 chars, include uppercase, lowercase, number, and special character.</p>
      </div>
      
      <select name="role" required className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
        <option value="">Select Role</option>
        <option value="DOCTOR">Doctor</option>
        <option value="RECEPTIONIST">Receptionist</option>
        <option value="LAB_TECH">Lab Technician</option>
      </select>

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Creating..." : "Create Staff Member"}
      </Button>
    </form>
  );
}
