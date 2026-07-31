'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createDoctor, updateDoctor } from './actions.server';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2 } from 'lucide-react';

export function DoctorForm({ initialData, departments = [] }: { initialData?: any, departments?: {id: string, name: string}[] }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditing = !!initialData;
  const p = initialData?.doctor_profile || {};

  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    mobile_number: initialData?.mobile_number || '',
    email: initialData?.email || '',
    image_url: p.image_url || '',
    designation: p.designation || '',
    qualifications: p.qualifications || '',
    experience_years: p.experience_years || '',
    speciality: p.speciality || '',
    location_branch: p.location_branch || '',
    languages_spoken: p.languages_spoken || '',
    about_bio: p.about_bio || '',
    expertise: p.expertise || '',
    services_offered: p.services_offered || '',
    professional_memberships: p.professional_memberships || '',
    education_fellowships: p.education_fellowships || '',
    awards_honors: p.awards_honors || '',
    research_publications: p.research_publications || '',
    is_leadership: p.is_leadership || false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (isEditing) {
        await updateDoctor(initialData.id, formData);
        toast.success('Doctor profile updated successfully!');
      } else {
        await createDoctor(formData);
        toast.success('Doctor created successfully!');
      }
      router.push('/admin/doctors');
    } catch (error: any) {
      toast.error('Error saving doctor: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">{isEditing ? 'Edit Doctor Profile' : 'Add New Doctor'}</h2>
          <p className="text-muted-foreground mt-1">Fill out the detailed portfolio for the doctor</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" type="button" onClick={() => router.push('/admin/doctors')}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isEditing ? 'Save Changes' : 'Create Doctor'}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="basic">Basic Information</TabsTrigger>
          <TabsTrigger value="professional">Professional Details</TabsTrigger>
          <TabsTrigger value="portfolio">Rich Portfolio</TabsTrigger>
        </TabsList>

        <TabsContent value="basic">
          <Card>
            <CardHeader>
              <CardTitle>Basic Contact Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name (Required)</label>
                  <Input name="name" value={formData.name} onChange={handleChange} required placeholder="Dr. John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Mobile Number (Required)</label>
                  <Input name="mobile_number" value={formData.mobile_number} onChange={handleChange} required placeholder="+91 9876543210" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="doctor@hospital.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Profile Image URL</label>
                  <Input name="image_url" value={formData.image_url} onChange={handleChange} placeholder="https://..." />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="professional">
          <Card>
            <CardHeader>
              <CardTitle>Professional Role</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Designation</label>
                  <Input name="designation" value={formData.designation} onChange={handleChange} placeholder="Consultant ENT Surgeon" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Speciality (Department)</label>
                  <select 
                    name="speciality" 
                    value={formData.speciality} 
                    onChange={handleChange as any} 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">Select Speciality</option>
                    {departments.map((dept) => (
                      <option key={dept.id} value={dept.name}>{dept.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Qualifications</label>
                  <Input name="qualifications" value={formData.qualifications} onChange={handleChange} placeholder="MBBS, MS (ENT)" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Years of Experience</label>
                  <Input name="experience_years" value={formData.experience_years} onChange={handleChange} placeholder="15 Years" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Location / Branch</label>
                  <Input name="location_branch" value={formData.location_branch} onChange={handleChange} placeholder="Malakpet" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Languages Spoken</label>
                  <Input name="languages_spoken" value={formData.languages_spoken} onChange={handleChange} placeholder="English, Telugu, Hindi" />
                </div>
                <div className="space-y-2 flex flex-col justify-end">
                  <label className="flex items-center space-x-2 text-sm font-medium cursor-pointer p-2 border rounded-md hover:bg-muted/50 transition">
                    <input
                      type="checkbox"
                      name="is_leadership"
                      checked={formData.is_leadership}
                      onChange={handleChange}
                      className="w-4 h-4 text-primary rounded focus:ring-primary"
                    />
                    <span>Mark as Leadership (Top Specialist)</span>
                  </label>
                  <p className="text-xs text-muted-foreground ml-6">
                    If checked, this doctor will appear in the &quot;Leadership&quot; section on the About Us page.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="portfolio">
          <Card>
            <CardHeader>
              <CardTitle>Rich Details & Portfolio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">About / Biography</label>
                <Textarea name="about_bio" value={formData.about_bio} onChange={handleChange} rows={4} placeholder="Write a detailed biography..." />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Expertise (One per line)</label>
                  <Textarea name="expertise" value={formData.expertise} onChange={handleChange} rows={5} placeholder="- Ear Surgeries&#10;- Sinus Surgeries" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Services Offered (One per line)</label>
                  <Textarea name="services_offered" value={formData.services_offered} onChange={handleChange} rows={5} placeholder="- Audiometry&#10;- Endoscopy" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Professional Memberships</label>
                  <Textarea name="professional_memberships" value={formData.professional_memberships} onChange={handleChange} rows={5} placeholder="- Medical Council of India" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Education & Fellowships</label>
                  <Textarea name="education_fellowships" value={formData.education_fellowships} onChange={handleChange} rows={5} placeholder="- Fellowship in Otology" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Awards & Honors</label>
                  <Textarea name="awards_honors" value={formData.awards_honors} onChange={handleChange} rows={5} placeholder="- Best Doctor 2021" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Research & Publications</label>
                  <Textarea name="research_publications" value={formData.research_publications} onChange={handleChange} rows={5} placeholder="- Journal of ENT, 2019" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </form>
  );
}
