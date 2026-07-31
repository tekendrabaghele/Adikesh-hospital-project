'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Stethoscope, User, MapPin, Edit, Trash2 } from 'lucide-react';
import { deleteDoctor } from './actions.server';
import { toast } from 'sonner';

export function DoctorListClient({ doctors }: { doctors: any[] }) {
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete Dr. ${name}? This action cannot be undone.`)) return;
    
    setIsDeleting(id);
    try {
      const result = await deleteDoctor(id);
      if (result && !result.success) {
        toast.error('Error deleting doctor: ' + result.error);
      } else {
        toast.success('Doctor deleted successfully');
      }
    } catch (error: any) {
      toast.error('Error deleting doctor: ' + error.message);
    } finally {
      setIsDeleting(null);
    }
  };

  return (
    <div className="space-y-4">
      {doctors.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center text-muted-foreground">
            No doctors found. Add one to get started.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <Card key={doc.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <div className="flex flex-col h-full">
                <div className="p-6 flex-grow">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      {doc.doctor_profile?.image_url ? (
                        <img 
                          src={doc.doctor_profile.image_url} 
                          alt={doc.name} 
                          className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary border-2 border-primary/20">
                          <User className="w-8 h-8" />
                        </div>
                      )}
                      <div>
                        <h3 className="font-bold text-lg leading-tight">{doc.name}</h3>
                        <p className="text-primary text-sm font-medium mt-1">
                          {doc.doctor_profile?.designation || 'Consultant'}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Stethoscope className="w-4 h-4" />
                      <span>{doc.doctor_profile?.speciality || 'Not specified'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{doc.doctor_profile?.location_branch || 'All Branches'}</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-muted/30 px-6 py-3 border-t flex justify-end space-x-2">
                  <Link href={`/admin/doctors/${doc.id}/edit`}>
                    <Button variant="outline" size="sm" className="h-8 text-xs">
                      <Edit className="w-3.5 h-3.5 mr-1" /> Edit
                    </Button>
                  </Link>
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    className="h-8 text-xs"
                    onClick={() => handleDelete(doc.id, doc.name)}
                    disabled={isDeleting === doc.id}
                  >
                    <Trash2 className="w-3.5 h-3.5 mr-1" /> 
                    {isDeleting === doc.id ? 'Deleting...' : 'Delete'}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
