import { useState, useEffect, type FormEvent } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactInlineFieldProps = {
  title?: string;
  subtext?: string;
  phone?: string;
  selectedService?: string;
  onServiceChange?: (service: string) => void;
  buttonText?: string;
  successText?: string;
  errorText?: string;
  sendingText?: string;
  sendErrorText?: string;
  ariaLabel?: string;
  className?: string;
};

const ContactInlineField = ({
  title = "Book your service",
  subtext = "Tell us about your business and we'll get you set up.",
  phone = "+1 (929) 833-8835",
  selectedService = "AI Receptionist",
  onServiceChange,
  buttonText = "Book now",
  successText = "Thank you! Your booking request has been received. We'll get back to you shortly.",
  errorText = "Please fill out all required fields with a valid email.",
  sendingText = "Booking...",
  sendErrorText = "Sending failed, please try again.",
  ariaLabel,
  className,
}: ContactInlineFieldProps) => {
  const [service, setService] = useState(selectedService);
  const [invalid, setInvalid] = useState(false);
  const form = useSiteForm();

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleServiceChange = (val: string) => {
    setService(val);
    onServiceChange?.(val);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const name = String(formData.get("name") ?? "").trim();
    const businessName = String(formData.get("businessName") ?? "").trim();
    const phoneNum = String(formData.get("phone") ?? "").trim();

    const ok = Boolean(name && businessName && phoneNum && /.+@.+\..+/.test(email));
    setInvalid(!ok);

    if (ok) {
      form.onSubmit(event);
    } else {
      event.preventDefault();
    }
  };

  return (
    <section id="contact" data-drift="hero" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)]", className)}>
      <div className="kit-card mx-auto flex w-[var(--container)] flex-col items-center gap-6 p-[1.375rem] text-center lg:p-10">
        <div className="flex flex-col items-center gap-3">
          <BlurReveal as="h2" className="max-w-[18ch] text-balance text-center text-[length:var(--text-h1)] font-light">
            {title}
          </BlurReveal>
          {subtext && (
            <BlurReveal as="p" delay={0.05} className="max-w-[28rem] text-balance text-center text-[length:var(--text-body)] text-muted-foreground">
              {subtext}
            </BlurReveal>
          )}
          {phone && (
            <BlurReveal delay={0.1} className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mt-1">
              Call or text us:{" "}
              <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="text-foreground underline underline-offset-4 hover:text-accent transition-colors">
                {phone}
              </a>
            </BlurReveal>
          )}
        </div>

        <BlurReveal as="form" delay={0.15} onSubmit={submit} className="w-full max-w-[36rem] flex flex-col gap-4 text-left mt-2">
          {form.honeypot}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-name" className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                Full name <span className="text-accent">*</span>
              </label>
              <input
                id="booking-name"
                name="name"
                required
                placeholder="Full name"
                autoComplete="name"
                className="h-[3.25rem] w-full border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-business" className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                Business name <span className="text-accent">*</span>
              </label>
              <input
                id="booking-business"
                name="businessName"
                required
                placeholder="Business name"
                autoComplete="organization"
                className="h-[3.25rem] w-full border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-phone" className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                Phone <span className="text-accent">*</span>
              </label>
              <input
                id="booking-phone"
                name="phone"
                type="tel"
                required
                placeholder="Phone number"
                autoComplete="tel"
                className="h-[3.25rem] w-full border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="booking-email" className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
                Email <span className="text-accent">*</span>
              </label>
              <input
                id="booking-email"
                name="email"
                type="email"
                required
                placeholder="Work email"
                autoComplete="email"
                className="h-[3.25rem] w-full border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="booking-service" className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
              Service <span className="text-accent">*</span>
            </label>
            <select
              id="booking-service"
              name="service"
              value={service}
              onChange={(e) => handleServiceChange(e.target.value)}
              className="h-[3.25rem] w-full border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] px-[1.125rem] text-[length:var(--text-body)] text-foreground focus:border-accent focus:outline-none cursor-pointer"
            >
              <option value="AI Receptionist" className="bg-background text-foreground">AI Receptionist</option>
              <option value="Website Build" className="bg-background text-foreground">Website Build</option>
              <option value="Both" className="bg-background text-foreground">Both</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="booking-message" className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
              Message <span className="text-muted-foreground/60">(optional)</span>
            </label>
            <textarea
              id="booking-message"
              name="message"
              rows={3}
              placeholder="Tell us about your business or any specific requirements..."
              className="w-full border border-border bg-[color-mix(in_srgb,var(--foreground)_3%,transparent)] p-[1.125rem] text-[length:var(--text-body)] text-foreground placeholder:text-muted-foreground focus:bg-[color-mix(in_srgb,var(--foreground)_5%,transparent)] focus:border-accent focus:outline-none resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={form.sent || form.sending}
            className="btn-primary w-full min-h-[3.25rem] inline-flex items-center justify-center font-medium mt-2 cursor-pointer disabled:opacity-50"
          >
            {form.sending ? sendingText : buttonText}
          </button>
        </BlurReveal>

        <p role="status" className="min-h-5 text-[length:var(--text-small)] text-accent text-center">
          {invalid ? errorText : form.sent ? successText : form.failed ? sendErrorText : ""}
        </p>
      </div>
    </section>
  );
};

export default ContactInlineField;
