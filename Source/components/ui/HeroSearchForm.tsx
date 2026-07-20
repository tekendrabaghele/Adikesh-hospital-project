"use client";

import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent } from "react";

interface Option {
  id: string;
  name: string;
}

interface HeroSearchFormProps {
  departments: Option[];
  doctors: Option[];
}

export function HeroSearchForm({ departments, doctors }: HeroSearchFormProps) {
  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const department = formData.get("department") as string;
    const doctor = formData.get("doctor") as string;

    if (!department && !doctor) {
      router.push("/doctors");
    } else {
      const searchParams = new URLSearchParams();
      if (department) searchParams.set("department", department);
      if (doctor) searchParams.set("doctor", doctor);
      router.push(`/book?${searchParams.toString()}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row items-stretch md:items-center bg-white rounded-3xl md:rounded-full p-2 md:pr-2 md:pl-4 shadow-xl border border-border/50 max-w-2xl w-full gap-2 md:gap-0"
    >
      {[
        { name: "department", label: "Select Department", options: departments, prefix: "", border: "border-b md:border-b-0 md:border-r border-border/50" },
        { name: "doctor", label: "Select Doctor", options: doctors, prefix: "Dr. ", border: "" },
      ].map((field) => (
        <div key={field.name} className={`flex-1 flex items-center px-4 py-3 md:py-2 w-full relative ${field.border}`}>
          <select
            aria-label={field.label}
            name={field.name}
            className="w-full bg-transparent text-sm text-muted-foreground outline-none cursor-pointer appearance-none z-10 pr-8"
            defaultValue=""
          >
            <option value="" disabled>{field.label}</option>
            {field.options.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {field.prefix}{opt.name}
              </option>
            ))}
          </select>
          <ChevronDown className="h-4 w-4 text-muted-foreground absolute right-4 pointer-events-none" />
        </div>
      ))}
      <button
        type="submit"
        className="bg-primary hover:bg-primary/90 text-white px-8 py-3 md:py-4 rounded-2xl md:rounded-full text-sm font-semibold transition-colors w-full md:w-auto mt-2 md:mt-0 whitespace-nowrap"
      >
        Find Doctors
      </button>
    </form>
  );
}
