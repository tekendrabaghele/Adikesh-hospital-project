'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { bookAppointment } from './actions';
import { getAvailableSlots } from './available-slots';
import { Button } from '@/components/ui/button';
import { ChevronRight, ChevronLeft, Calendar, User, Clock, Star, Info } from 'lucide-react';
import { useFormStatus } from 'react-dom';

function SubmitButton({ disabled }: { disabled?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending || disabled} className="bg-[#059669] hover:bg-[#047857] text-white font-bold h-14 w-full rounded-xl shadow-lg text-lg mt-6">
      {pending ? 'Confirming Booking...' : 'Confirm Appointment'}
    </Button>
  );
}

export function BookForm({ 
  doctors, 
  defaultDoctorId = '',
  initialName = '',
  initialEmail = '',
  initialMobile = ''
}: { 
  doctors: { id: string; name: string; speciality: string; image_url: string | null; fee: number }[];
  defaultDoctorId?: string;
  initialName?: string;
  initialEmail?: string;
  initialMobile?: string;
}) {
  const [step, setStep] = useState(1);
  const [doctorId, setDoctorId] = useState(defaultDoctorId);
  const [dateStr, setDateStr] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  
  const [slots, setSlots] = useState<string[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  
  const formRef = useRef<HTMLFormElement>(null);

  // Fetch slots when date or doctor changes
  useEffect(() => {
    if (doctorId && dateStr) {
      setIsLoadingSlots(true);
      setTimeSlot(''); // Reset selected time when date changes
      
      let isMounted = true;
      getAvailableSlots(doctorId, dateStr)
        .then(available => {
          if (isMounted) {
            setSlots(available);
            setIsLoadingSlots(false);
          }
        })
        .catch(err => {
          console.error(err);
          if (isMounted) setIsLoadingSlots(false);
        });
      
      return () => { isMounted = false; };
    } else {
      setSlots([]);
    }
  }, [doctorId, dateStr]);

  const selectedDoctor = doctors.find(d => d.id === doctorId);
  const today = new Date().toISOString().split('T')[0];

  // Helper to get dates for the next 7 days
  const getNext7Days = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        value: d.toISOString().split('T')[0],
        dayStr: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' }),
        dateStr: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      });
    }
    return dates;
  };

  const handleNext = () => setStep(s => Math.min(s + 1, 3));
  const handlePrev = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div className="flex flex-col md:flex-row min-h-[600px]">
      
      {/* Left Sidebar: Progress & Summary */}
      <div className="w-full md:w-1/3 bg-gray-50 p-8 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col">
         <h3 className="text-xl font-bold text-gray-900 mb-8">Booking Process</h3>
         
         <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent hidden md:block">
            {/* Step 1 Indicator */}
            <div className={`relative flex items-center space-x-4 ${step >= 1 ? 'opacity-100' : 'opacity-40'}`}>
               <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 shadow-sm z-10 transition-colors ${step >= 1 ? 'bg-[#059669] text-white' : 'bg-white text-gray-400 border-2 border-gray-200'}`}>1</div>
               <div>
                 <div className={`font-bold ${step >= 1 ? 'text-gray-900' : 'text-gray-500'}`}>Select Specialist</div>
                 {selectedDoctor && <div className="text-xs text-[#059669] font-semibold mt-0.5">Dr. {selectedDoctor.name}</div>}
               </div>
            </div>
            
            {/* Step 2 Indicator */}
            <div className={`relative flex items-center space-x-4 ${step >= 2 ? 'opacity-100' : 'opacity-40'}`}>
               <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 shadow-sm z-10 transition-colors ${step >= 2 ? 'bg-[#059669] text-white' : 'bg-white text-gray-400 border-2 border-gray-200'}`}>2</div>
               <div>
                 <div className={`font-bold ${step >= 2 ? 'text-gray-900' : 'text-gray-500'}`}>Choose Slot</div>
                 {dateStr && timeSlot && <div className="text-xs text-[#059669] font-semibold mt-0.5">{dateStr} at {timeSlot}</div>}
               </div>
            </div>

            {/* Step 3 Indicator */}
            <div className={`relative flex items-center space-x-4 ${step >= 3 ? 'opacity-100' : 'opacity-40'}`}>
               <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 shadow-sm z-10 transition-colors ${step >= 3 ? 'bg-[#059669] text-white' : 'bg-white text-gray-400 border-2 border-gray-200'}`}>3</div>
               <div>
                 <div className={`font-bold ${step >= 3 ? 'text-gray-900' : 'text-gray-500'}`}>Confirm Details</div>
               </div>
            </div>
         </div>

         {/* Mobile Progress */}
         <div className="md:hidden flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
               <div className="w-8 h-8 rounded-full bg-[#059669] text-white flex items-center justify-center font-bold text-sm">{step}</div>
               <span className="font-bold text-gray-900">
                 {step === 1 ? 'Select Specialist' : step === 2 ? 'Choose Slot' : 'Confirm Details'}
               </span>
            </div>
            <div className="text-xs text-gray-400 font-bold">Step {step} of 3</div>
         </div>

         {/* Order Summary (Visible on step 3) */}
         {step === 3 && selectedDoctor && (
           <div className="mt-auto pt-8 border-t border-gray-200">
              <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wider">Booking Summary</h4>
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 space-y-3">
                 <div className="flex justify-between items-center text-sm">
                   <span className="text-gray-500">Consultation Fee</span>
                   <span className="font-bold">₹{selectedDoctor.fee}</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                   <span className="text-gray-500">Registration</span>
                   <span className="font-bold">₹0</span>
                 </div>
                 <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                   <span className="font-bold text-gray-900">Total Payable</span>
                   <span className="text-xl font-extrabold text-[#059669]">₹{selectedDoctor.fee}</span>
                 </div>
                 <div className="flex items-start space-x-2 bg-blue-50 text-blue-700 p-2 rounded-lg text-xs mt-4">
                   <Info className="w-4 h-4 shrink-0 mt-0.5"/>
                   <span>Pay at the hospital registration desk before your appointment.</span>
                 </div>
              </div>
           </div>
         )}
      </div>

      {/* Right Content Area */}
      <div className="w-full md:w-2/3 p-8">
         <form ref={formRef} action={bookAppointment} className="h-full flex flex-col">
            
            {/* Step 1: Select Doctor */}
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300 flex-1">
                 <h2 className="text-2xl font-bold text-gray-900 mb-6">Who would you like to consult?</h2>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   {doctors.map(doc => (
                     <div 
                       key={doc.id}
                       onClick={() => setDoctorId(doc.id)}
                       className={`relative rounded-xl border-2 p-4 cursor-pointer transition-all ${doctorId === doc.id ? 'border-[#059669] bg-teal-50/50 shadow-md' : 'border-gray-100 hover:border-[#059669]/50 hover:bg-gray-50'}`}
                     >
                        <div className="flex items-start space-x-3">
                           {doc.image_url ? (
                              <img src={doc.image_url} alt={doc.name} className="w-12 h-12 rounded-full object-cover shadow-sm border border-gray-100" />
                           ) : (
                              <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center text-[#059669] font-bold">
                                 {doc.name.substring(0, 2).toUpperCase()}
                              </div>
                           )}
                           <div>
                              <h4 className="font-bold text-gray-900 leading-tight">Dr. {doc.name}</h4>
                              <p className="text-xs text-[#059669] font-semibold mt-0.5">{doc.speciality}</p>
                              <div className="flex items-center space-x-1 text-xs text-gray-500 mt-1">
                                 <Star className="w-3 h-3 text-yellow-400 fill-current"/> <span>4.9</span>
                                 <span className="mx-1">•</span>
                                 <span>₹{doc.fee}</span>
                              </div>
                           </div>
                        </div>
                     </div>
                   ))}
                 </div>
                 <div className="mt-8 flex justify-end">
                    <Button type="button" onClick={handleNext} disabled={!doctorId} className="bg-gray-900 hover:bg-black text-white font-bold h-12 px-8 rounded-xl shadow-md">
                      Next Step <ChevronRight className="w-4 h-4 ml-2"/>
                    </Button>
                 </div>
              </div>
            )}

            {/* Step 2: Select Date & Time */}
            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300 flex-1 flex flex-col">
                 <Button type="button" variant="ghost" onClick={handlePrev} className="self-start -ml-4 mb-4 text-gray-500 hover:text-gray-900">
                    <ChevronLeft className="w-4 h-4 mr-1"/> Back
                 </Button>
                 
                 <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Date & Time</h2>
                 
                 {/* Date Selection */}
                 <div className="mb-8">
                    <div className="flex items-center justify-between mb-3">
                       <label className="text-sm font-bold text-gray-700">Select Date</label>
                    </div>
                    <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
                       {getNext7Days().map(d => (
                          <div 
                            key={d.value}
                            onClick={() => setDateStr(d.value)}
                            className={`flex flex-col items-center justify-center min-w-[72px] h-20 rounded-2xl border-2 cursor-pointer transition-all ${dateStr === d.value ? 'border-[#059669] bg-[#059669] text-white shadow-md' : 'border-gray-100 bg-white hover:border-[#059669]/30 hover:bg-teal-50 text-gray-700'}`}
                          >
                             <span className={`text-[10px] font-bold uppercase tracking-wider ${dateStr === d.value ? 'text-teal-100' : 'text-gray-400'}`}>{d.dayStr}</span>
                             <span className="font-bold text-sm mt-1">{d.dateStr}</span>
                          </div>
                       ))}
                       {/* Fallback standard date input for future dates */}
                       <div className="relative min-w-[72px] h-20 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:border-[#059669]/50 hover:text-[#059669] cursor-pointer bg-gray-50 transition-colors">
                          <Calendar className="w-5 h-5 mb-1" />
                          <span className="text-[10px] font-bold uppercase">More</span>
                          <input type="date" min={today} className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => setDateStr(e.target.value)} />
                       </div>
                    </div>
                 </div>

                 {/* Time Selection */}
                 <div className="flex-1">
                    <label className="text-sm font-bold text-gray-700 mb-3 block">Available Slots {dateStr && `for ${dateStr}`}</label>
                    
                    {!dateStr ? (
                       <div className="bg-gray-50 border border-gray-200 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-gray-400">
                          <Calendar className="w-8 h-8 mb-2 opacity-50" />
                          <p className="text-sm font-medium">Please select a date first</p>
                       </div>
                    ) : isLoadingSlots ? (
                       <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                          {[1,2,3,4,5,6,7,8].map(i => (
                             <div key={i} className="h-12 bg-gray-100 animate-pulse rounded-xl"></div>
                          ))}
                       </div>
                    ) : slots.length === 0 ? (
                       <div className="bg-red-50 border border-red-100 rounded-xl p-8 flex flex-col items-center justify-center text-red-500">
                          <Clock className="w-8 h-8 mb-2 opacity-50" />
                          <p className="text-sm font-medium">No slots available for this date.</p>
                          <p className="text-xs mt-1 text-red-400">Please choose another date.</p>
                       </div>
                    ) : (
                       <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                          {slots.map(slot => (
                             <div 
                               key={slot}
                               onClick={() => setTimeSlot(slot)}
                               className={`h-12 flex items-center justify-center rounded-xl border-2 cursor-pointer text-sm font-bold transition-all ${timeSlot === slot ? 'border-[#059669] bg-[#059669] text-white shadow-md' : 'border-gray-100 bg-white hover:border-[#059669]/50 hover:bg-teal-50 text-gray-700'}`}
                             >
                                {slot}
                             </div>
                          ))}
                       </div>
                    )}
                 </div>

                 <div className="mt-8 flex justify-end border-t border-gray-100 pt-6">
                    <Button type="button" onClick={handleNext} disabled={!dateStr || !timeSlot} className="bg-gray-900 hover:bg-black text-white font-bold h-12 px-8 rounded-xl shadow-md">
                      Next Step <ChevronRight className="w-4 h-4 ml-2"/>
                    </Button>
                 </div>
              </div>
            )}

            {/* Step 3: Confirm Details */}
            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300 flex-1 flex flex-col">
                 <Button type="button" variant="ghost" onClick={handlePrev} className="self-start -ml-4 mb-4 text-gray-500 hover:text-gray-900">
                    <ChevronLeft className="w-4 h-4 mr-1"/> Back
                 </Button>
                 
                 <h2 className="text-2xl font-bold text-gray-900 mb-6">Confirm Patient Details</h2>
                 
                 <div className="space-y-4">
                    <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 flex items-start space-x-3 text-sm text-blue-800">
                       <Info className="w-5 h-5 shrink-0 mt-0.5 text-blue-500" />
                       <p>These details are fetched from your secure patient profile. If you wish to change them, please update your profile settings.</p>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Patient Name</label>
                      <input name="name" required readOnly defaultValue={initialName}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 font-medium focus:outline-none cursor-not-allowed" />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address</label>
                      <input name="email" type="email" required readOnly defaultValue={initialEmail}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 font-medium focus:outline-none cursor-not-allowed" />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Mobile Number</label>
                      <input name="mobile" type="tel" pattern="\d{10}" required readOnly defaultValue={initialMobile}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 font-medium focus:outline-none cursor-not-allowed" />
                    </div>
                 </div>

                 {/* Hidden inputs to submit the form data */}
                 <input type="hidden" name="doctor_id" value={doctorId} />
                 <input type="hidden" name="date" value={dateStr} />
                 <input type="hidden" name="time" value={timeSlot} />

                 <div className="mt-auto pt-6">
                    <SubmitButton disabled={!doctorId || !dateStr || !timeSlot} />
                 </div>
              </div>
            )}
            
         </form>
      </div>

    </div>
  );
}
