import { useEffect, useRef, useState } from "react";
import { X, Upload, BriefcaseBusiness } from "lucide-react";
import { openings } from "../../data/siteData";
import { emailPattern, phonePattern, useFormValidation } from "../../hooks/useFormValidation";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
type CareerValues = {
  name: string;
  email: string;
  phone: string;
  position: string;
  resume: File | null;
  message: string;
};
const initial: CareerValues = {
  name: "",
  email: "",
  phone: "",
  position: "",
  resume: null,
  message: "",
};
export function Careers() {
  const [values, setValues] = useState(initial);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const { errors, submitting, success, setSuccess, errorSummaryRef, submitUiOnly } =
    useFormValidation();
  const show = (position: string, button: HTMLButtonElement) => {
    triggerRef.current = button;
    setValues({ ...initial, position });
    setOpen(true);
  };
  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      triggerRef.current?.focus();
      return;
    }
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>("button,input,textarea");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    window.setTimeout(() => modalRef.current?.querySelector<HTMLElement>("input")?.focus(), 0);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const update = (field: keyof CareerValues, value: string | File | null) =>
    setValues((current) => ({ ...current, [field]: value }));
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!emailPattern.test(values.email)) next.email = "Enter a valid email address.";
    if (!phonePattern.test(values.phone)) next.phone = "Enter a valid phone number.";
    if (!values.position) next.position = "Select a position.";
    if (!values.resume) next.resume = "Please attach your resume.";
    else if (
      values.resume.size > 5 * 1024 * 1024 ||
      ![
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ].includes(values.resume.type)
    )
      next.resume = "Resume must be PDF, DOC or DOCX under 5 MB.";
    void submitUiOnly(next, () => setValues(initial));
  };
  return (
    <section
      id="careers"
      aria-labelledby="careers-title"
      className="section-space scroll-mt-20 bg-white"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Careers"
            title="Build work that has a real-world impact."
            description="Join a team where practical thinking, pride in craft and a willingness to learn are valued every day."
          />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {openings.map((opening, index) => (
            <Reveal key={opening.title} delay={index * 80}>
              <article className="border border-line bg-mist p-6">
                <BriefcaseBusiness className="text-orange" size={29} />
                <h3 className="mt-6 text-lg font-bold text-navy">{opening.title}</h3>
                <p className="mt-3 text-sm text-steel">
                  {opening.location} · {opening.type}
                </p>
                <button
                  type="button"
                  onClick={(event) => show(opening.title, event.currentTarget)}
                  className="focus-ring mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange hover:text-orange-dark"
                >
                  Apply Now <span aria-hidden="true">→</span>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/80 p-4"
          onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-orange">
                  Join our team
                </p>
                <h2 id="application-title" className="mt-2 text-2xl font-bold text-navy">
                  Application form
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close application form"
                onClick={() => setOpen(false)}
                className="focus-ring text-steel"
              >
                <X />
              </button>
            </div>
            {success ? (
              <div className="py-14 text-center">
                <h3 className="text-xl font-bold text-navy">Application received</h3>
                <p className="mt-3 text-sm text-steel">
                  Thank you. Our team will review your details and be in touch.
                </p>
                <button
                  type="button"
                  className="focus-ring mt-6 font-bold text-orange"
                  onClick={() => {
                    setSuccess(false);
                    setOpen(false);
                  }}
                >
                  Close
                </button>
              </div>
            ) : (
              <form className="mt-7 space-y-4" onSubmit={submit} noValidate>
                <div ref={errorSummaryRef} tabIndex={-1} aria-live="polite">
                  {Object.keys(errors).length > 0 && (
                    <p className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                      Please correct the highlighted fields below.
                    </p>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["name", "Full name", "text"],
                    ["email", "Email address", "email"],
                    ["phone", "Phone number", "tel"],
                  ].map(([field, label, type]) => (
                    <label
                      key={field}
                      className="text-sm font-semibold text-navy sm:last:col-span-2"
                    >
                      {label}
                      <input
                        type={type}
                        value={values[field as keyof CareerValues] as string}
                        onChange={(e) => update(field as keyof CareerValues, e.target.value)}
                        aria-invalid={!!errors[field]}
                        aria-describedby={errors[field] ? `${field}-error` : undefined}
                        className="focus-ring mt-2 w-full border border-line px-3 py-2.5 font-normal"
                      />
                      {errors[field] && (
                        <span
                          id={`${field}-error`}
                          className="mt-1 block text-xs font-normal text-red-600"
                        >
                          {errors[field]}
                        </span>
                      )}
                    </label>
                  ))}
                </div>
                <label className="block text-sm font-semibold text-navy">
                  Position
                  <input
                    value={values.position}
                    readOnly
                    aria-invalid={!!errors.position}
                    className="mt-2 w-full border border-line bg-mist px-3 py-2.5 font-normal"
                  />
                  {errors.position && (
                    <span className="mt-1 block text-xs font-normal text-red-600">
                      {errors.position}
                    </span>
                  )}
                </label>
                <label className="block text-sm font-semibold text-navy">
                  Resume
                  <span className="mt-2 flex items-center gap-2 border border-dashed border-line p-3 font-normal text-steel">
                    <Upload size={17} />
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => update("resume", e.target.files?.[0] ?? null)}
                      className="w-full text-xs"
                    />
                  </span>
                  {errors.resume && (
                    <span className="mt-1 block text-xs font-normal text-red-600">
                      {errors.resume}
                    </span>
                  )}
                </label>
                <label className="block text-sm font-semibold text-navy">
                  Message <span className="font-normal text-steel">(optional)</span>
                  <textarea
                    value={values.message}
                    onChange={(e) => update("message", e.target.value)}
                    rows={3}
                    className="focus-ring mt-2 w-full border border-line px-3 py-2.5 font-normal"
                  />
                </label>
                <Button>{submitting ? "Sending application…" : "Submit application"}</Button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
