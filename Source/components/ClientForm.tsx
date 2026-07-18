'use client';

import { toast } from 'sonner';
import { useRef, useTransition } from 'react';

interface ClientFormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  action: (formData: FormData) => Promise<void>;
  successMessage?: string;
  resetOnSuccess?: boolean;
  onSuccess?: () => void;
}

export function ClientForm({ action, children, successMessage, resetOnSuccess = true, ...props }: ClientFormProps) {
  const ref = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | HTMLInputElement;
    if (submitter && submitter.name) {
      formData.append(submitter.name, submitter.value);
    }
    
    startTransition(async () => {
      try {
        await action(formData);
        if (successMessage) toast.success(successMessage);
        if (resetOnSuccess) ref.current?.reset();
        if (props.onSuccess) props.onSuccess();
      } catch (err: any) {
        if (err?.message === 'NEXT_REDIRECT' || (err?.digest && err.digest.startsWith('NEXT_REDIRECT'))) {
          throw err;
        }
        toast.error(err.message || 'An error occurred. Please try again.');
      }
    });
  };

  return (
    <form ref={ref} onSubmit={handleSubmit} {...props}>
      <fieldset disabled={isPending} className="contents group">
        {children}
      </fieldset>
    </form>
  );
}
