import { AnimatedPatientIllustration } from '@/components/ui/AnimatedPatientIllustration';

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex bg-[#FDFDFD]">
      {/* Left Column: Illustration */}
      <div className="hidden lg:flex w-1/2 items-center justify-center p-12 bg-[#F9FAFB]">
        <AnimatedPatientIllustration />
      </div>

      {/* Right Column: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
        <div className="w-full max-w-[440px] space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 py-8">
          {children}
        </div>
      </div>
    </div>
  );
}
