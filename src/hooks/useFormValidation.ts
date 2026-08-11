import { useRef, useState } from "react";
export type FormErrors = Record<string, string>;
export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const phonePattern = /^[+]?[\d\s()-]{10,}$/;
export function useFormValidation() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const submitUiOnly = async (nextErrors: FormErrors, reset: () => void) => {
    setErrors(nextErrors);
    setSuccess(false);
    if (Object.keys(nextErrors).length) {
      window.setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return;
    }
    setSubmitting(true);
    await new Promise((resolve) => window.setTimeout(resolve, 700)); // UI-only submission stub; no backend is connected.
    setSubmitting(false);
    setSuccess(true);
    reset();
  };
  return { errors, setErrors, submitting, success, setSuccess, errorSummaryRef, submitUiOnly };
}
