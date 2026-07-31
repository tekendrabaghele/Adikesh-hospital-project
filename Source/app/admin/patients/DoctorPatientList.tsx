'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getDoctorPatients, getUnassignedPatients } from './actions.server';
import { ChevronDown, ChevronRight, User, Calendar, Phone, Mail, Stethoscope } from 'lucide-react';

type Doctor = {
  id: string;
  name: string;
  email: string | null;
  _count: { doctor_appointments: number };
};

type AppointmentData = {
  id: string;
  notes: string | null;
  status: string;
  patient: {
    id: string;
    name: string;
    mobile_number: string;
    email: string | null;
    created_at: Date;
  };
};

type DateGroup = {
  date: string;
  appointments: AppointmentData[];
};

export function DoctorPatientList({ initialDoctors }: { initialDoctors: Doctor[] }) {
  const [expandedDocId, setExpandedDocId] = useState<string | null>(null);
  const [docData, setDocData] = useState<Record<string, DateGroup[]>>({});
  const [loadingDocId, setLoadingDocId] = useState<string | null>(null);

  const [showUnassigned, setShowUnassigned] = useState(false);
  const [unassignedData, setUnassignedData] = useState<any[]>([]);
  const [loadingUnassigned, setLoadingUnassigned] = useState(false);

  // Track which patient's details are expanded
  const [expandedPatientId, setExpandedPatientId] = useState<string | null>(null);

  const toggleDoctor = async (doctorId: string) => {
    if (expandedDocId === doctorId) {
      setExpandedDocId(null);
      return;
    }
    setExpandedDocId(doctorId);
    setShowUnassigned(false);

    if (!docData[doctorId]) {
      setLoadingDocId(doctorId);
      try {
        const data = await getDoctorPatients(doctorId);
        setDocData((prev) => ({ ...prev, [doctorId]: data }));
      } catch (error) {
        console.error('Failed to load doctor patients:', error);
      } finally {
        setLoadingDocId(null);
      }
    }
  };

  const toggleUnassigned = async () => {
    if (showUnassigned) {
      setShowUnassigned(false);
      return;
    }
    setShowUnassigned(true);
    setExpandedDocId(null);

    if (unassignedData.length === 0) {
      setLoadingUnassigned(true);
      try {
        const data = await getUnassignedPatients();
        setUnassignedData(data);
      } catch (error) {
        console.error('Failed to load unassigned patients:', error);
      } finally {
        setLoadingUnassigned(false);
      }
    }
  };

  const togglePatient = (patientId: string) => {
    setExpandedPatientId(expandedPatientId === patientId ? null : patientId);
  };

  return (
    <div className="space-y-4">
      {/* Doctors List */}
      {initialDoctors.map((doc) => (
        <Card key={doc.id} className="overflow-hidden transition-all duration-200">
          <div 
            onClick={() => toggleDoctor(doc.id)}
            className="flex items-center justify-between p-4 cursor-pointer hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-lg leading-none">{doc.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {doc._count.doctor_appointments} Total Appointments
                </p>
              </div>
            </div>
            <div>
              {expandedDocId === doc.id ? <ChevronDown className="w-5 h-5 text-muted-foreground" /> : <ChevronRight className="w-5 h-5 text-muted-foreground" />}
            </div>
          </div>

          {expandedDocId === doc.id && (
            <div className="border-t bg-slate-50/50 p-4">
              {loadingDocId === doc.id ? (
                <div className="text-center py-4 text-sm text-muted-foreground animate-pulse">Loading data...</div>
              ) : docData[doc.id]?.length === 0 ? (
                <div className="text-center py-4 text-sm text-muted-foreground">No patients found for this doctor.</div>
              ) : (
                <div className="space-y-6">
                  {docData[doc.id]?.map((group) => (
                    <div key={group.date} className="bg-white border rounded-md shadow-sm overflow-hidden">
                      <div className="bg-muted px-4 py-2 border-b flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="font-medium text-sm">
                          {new Date(group.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full ml-auto">
                          {group.appointments.length} Patients
                        </span>
                      </div>
                      
                      <div className="divide-y">
                        {group.appointments.map((appt) => (
                          <div key={appt.id} className="p-0">
                            <div 
                              className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-muted/30 transition-colors"
                              onClick={() => togglePatient(appt.patient.id)}
                            >
                              <div className="flex items-center space-x-3">
                                <User className="w-4 h-4 text-muted-foreground" />
                                <span className="font-medium">{appt.patient.name}</span>
                              </div>
                              <button className="text-xs font-semibold text-primary hover:underline">
                                {expandedPatientId === appt.patient.id ? 'Hide Details' : 'Expand Details'}
                              </button>
                            </div>
                            
                            {/* Expanded Patient Details */}
                            {expandedPatientId === appt.patient.id && (
                              <div className="px-4 pb-4 pt-2 bg-muted/10 text-sm grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-dashed">
                                <div className="space-y-2">
                                  <div className="flex items-center space-x-2 text-muted-foreground">
                                    <Phone className="w-3.5 h-3.5" />
                                    <span>{appt.patient.mobile_number}</span>
                                  </div>
                                  {appt.patient.email && (
                                    <div className="flex items-center space-x-2 text-muted-foreground">
                                      <Mail className="w-3.5 h-3.5" />
                                      <span>{appt.patient.email}</span>
                                    </div>
                                  )}
                                </div>
                                <div className="space-y-2">
                                  <div className="text-xs text-muted-foreground">
                                    <span className="font-semibold">Registered:</span> {new Date(appt.patient.created_at).toLocaleDateString()}
                                  </div>
                                  {appt.notes && (
                                    <div className="text-xs text-muted-foreground">
                                      <span className="font-semibold">Doctor&apos;s Note:</span> {appt.notes}
                                    </div>
                                  )}
                                  <div className="text-xs text-muted-foreground">
                                    <span className="font-semibold">Status:</span> <span className="uppercase text-primary">{appt.status}</span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </Card>
      ))}

      {/* Unassigned Patients */}
      <Card className="overflow-hidden transition-all duration-200 border-dashed border-2">
        <div 
          onClick={toggleUnassigned}
          className="flex items-center justify-between p-4 cursor-pointer hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center space-x-4">
            <div className="bg-gray-100 p-2 rounded-full text-gray-500">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-lg leading-none">Unassigned Patients</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Registered patients with no appointments
              </p>
            </div>
          </div>
          <div>
            {showUnassigned ? <ChevronDown className="w-5 h-5 text-muted-foreground" /> : <ChevronRight className="w-5 h-5 text-muted-foreground" />}
          </div>
        </div>

        {showUnassigned && (
          <div className="border-t bg-slate-50/50 p-4">
            {loadingUnassigned ? (
              <div className="text-center py-4 text-sm text-muted-foreground animate-pulse">Loading data...</div>
            ) : unassignedData.length === 0 ? (
              <div className="text-center py-4 text-sm text-muted-foreground">No unassigned patients found.</div>
            ) : (
              <div className="bg-white border rounded-md shadow-sm divide-y">
                {unassignedData.map((patient) => (
                  <div key={patient.id} className="p-0">
                    <div 
                      className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-muted/30 transition-colors"
                      onClick={() => togglePatient(patient.id)}
                    >
                      <div className="flex items-center space-x-3">
                        <User className="w-4 h-4 text-muted-foreground" />
                        <span className="font-medium">{patient.name}</span>
                      </div>
                      <button className="text-xs font-semibold text-primary hover:underline">
                        {expandedPatientId === patient.id ? 'Hide Details' : 'Expand Details'}
                      </button>
                    </div>
                    
                    {expandedPatientId === patient.id && (
                      <div className="px-4 pb-4 pt-2 bg-muted/10 text-sm grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-dashed">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2 text-muted-foreground">
                            <Phone className="w-3.5 h-3.5" />
                            <span>{patient.mobile_number}</span>
                          </div>
                          {patient.email && (
                            <div className="flex items-center space-x-2 text-muted-foreground">
                              <Mail className="w-3.5 h-3.5" />
                              <span>{patient.email}</span>
                            </div>
                          )}
                        </div>
                        <div className="space-y-2">
                          <div className="text-xs text-muted-foreground">
                            <span className="font-semibold">Registered:</span> {new Date(patient.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
