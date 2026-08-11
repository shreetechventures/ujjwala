import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { services } from "../../data/siteData";
import { emailPattern, phonePattern, useFormValidation } from "../../hooks/useFormValidation";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
export function Contact() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const { errors, submitting, success, setSuccess, errorSummaryRef, submitUiOnly } =
    useFormValidation();
  const update = (field: keyof typeof values, value: string) =>
    setValues((current) => ({ ...current, [field]: value }));
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!emailPattern.test(values.email)) next.email = "Enter a valid email address.";
    if (!phonePattern.test(values.phone)) next.phone = "Enter a valid phone number.";
    if (!values.service) next.service = "Select a service.";
    if (!values.message.trim()) next.message = "Tell us a little about your requirement.";
    void submitUiOnly(next, () =>
      setValues({ name: "", email: "", phone: "", service: "", message: "" }),
    );
  };
  return (
    <section
      id="contact-form"
      aria-labelledby="contact-form-title"
      className="section-space scroll-mt-20 bg-navy"
    >
      <Container className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            light
            eyebrow="Start a conversation"
            title="Let's make your next project more dependable."
            description="Share a drawing, a challenge or simply an idea. Our engineering team will respond with practical next steps."
          />
          <div className="mt-9 space-y-5 text-sm text-blue-100">
            <a
              href="https://maps.google.com/?q=MIDC+Bhosari+Pune"
              className="focus-ring flex items-start gap-3 hover:text-white"
            >
              <MapPin className="shrink-0 text-orange-light" size={19} />
              MIDC Bhosari, Pune, Maharashtra 411026
            </a>
            <a
              href="tel:+912027124580"
              className="focus-ring flex items-center gap-3 hover:text-white"
            >
              <Phone className="text-orange-light" size={19} />
              +91 20 2712 4580
            </a>
            <a
              href="mailto:hello@ujjawalengineering.in"
              className="focus-ring flex items-center gap-3 hover:text-white"
            >
              <Mail className="text-orange-light" size={19} />
              hello@ujjawalengineering.in
            </a>
          </div>
          <div className="mt-8 overflow-hidden border border-white/15">
            <iframe
              title="Map showing Ujjawal Engineering in Bhosari, Pune"
              src="https://www.google.com/maps?q=Bhosari%20Pune&output=embed"
              loading="lazy"
              className="h-48 w-full border-0 grayscale"
            />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="bg-white p-6 sm:p-8">
            <h3 id="contact-form-title" className="text-xl font-bold text-navy">
              Tell us about your requirement
            </h3>
            {success ? (
              <div className="py-16 text-center">
                <h4 className="text-xl font-bold text-navy">Message sent successfully</h4>
                <p className="mt-3 text-sm text-steel">
                  Thank you. This UI demo has recorded your enquiry; our team will follow up
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="focus-ring mt-6 font-bold text-orange"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="mt-6 space-y-4" onSubmit={submit} noValidate>
                <div ref={errorSummaryRef} tabIndex={-1} aria-live="polite">
                  {Object.keys(errors).length > 0 && (
                    <p className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                      Please correct the highlighted fields below.
                    </p>
                  )}
                </div>
                {[
                  ["name", "Full name", "text"],
                  ["email", "Email address", "email"],
                  ["phone", "Phone number", "tel"],
                ].map(([field, label, type]) => (
                  <label key={field} className="block text-sm font-semibold text-navy">
                    {label}
                    <input
                      type={type}
                      value={values[field as keyof typeof values]}
                      onChange={(e) => update(field as keyof typeof values, e.target.value)}
                      aria-invalid={!!errors[field]}
                      aria-describedby={errors[field] ? `${field}-contact-error` : undefined}
                      className="focus-ring mt-2 w-full border border-line px-3 py-2.5 font-normal"
                    />
                    {errors[field] && (
                      <span
                        id={`${field}-contact-error`}
                        className="mt-1 block text-xs font-normal text-red-600"
                      >
                        {errors[field]}
                      </span>
                    )}
                  </label>
                ))}
                <label className="block text-sm font-semibold text-navy">
                  Service required
                  <select
                    value={values.service}
                    onChange={(e) => update("service", e.target.value)}
                    aria-invalid={!!errors.service}
                    className="focus-ring mt-2 w-full border border-line bg-white px-3 py-2.5 font-normal"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service.title}>{service.title}</option>
                    ))}
                  </select>
                  {errors.service && (
                    <span className="mt-1 block text-xs font-normal text-red-600">
                      {errors.service}
                    </span>
                  )}
                </label>
                <label className="block text-sm font-semibold text-navy">
                  Message
                  <textarea
                    value={values.message}
                    onChange={(e) => update("message", e.target.value)}
                    rows={4}
                    aria-invalid={!!errors.message}
                    className="focus-ring mt-2 w-full border border-line px-3 py-2.5 font-normal"
                  />
                  {errors.message && (
                    <span className="mt-1 block text-xs font-normal text-red-600">
                      {errors.message}
                    </span>
                  )}
                </label>
                <Button>{submitting ? "Sending enquiry…" : "Send enquiry"}</Button>
              </form>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
