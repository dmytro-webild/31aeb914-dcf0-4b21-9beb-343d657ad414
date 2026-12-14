import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import StarButton from "@/components/kit/StarButton";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

export type PricingPlan = {
  title: string;
  price: string;
  period?: string;
  description: string;
  features?: string[];
  href?: string;
  buttonText?: string;
};

type PricingCardsProps = {
  tag?: string;
  title?: string;
  description?: string;
  plans?: PricingPlan[];
  onSelectService?: (service: string) => void;
  ariaLabel?: string;
  className?: string;
};

export default function PricingCards({
  tag = "Pricing",
  title = "Simple, transparent pricing",
  description = "No hidden fees or long-term contracts. Choose the service built for your trade.",
  plans = [
    {
      title: "AI Receptionist",
      price: "$400",
      period: "/month",
      description: "Answers every call 24/7, books jobs into your calendar, handles common questions, and texts you a summary after every call.",
      features: [
        "24/7 365 call answering",
        "Direct calendar scheduling",
        "Instant SMS summaries after calls",
        "Custom knowledge base for your trade"
      ],
      href: "#contact",
      buttonText: "Book AI Receptionist"
    },
    {
      title: "Website Build",
      price: "$600",
      period: "one-time or $400/month",
      description: "A fast, modern website built for your business, designed to turn visitors into calls and booked jobs.",
      features: [
        "Modern, mobile-optimized design",
        "Built to generate calls & bookings",
        "Domain setup & high-speed hosting",
        "Full trade branding & custom content"
      ],
      href: "#contact",
      buttonText: "Book Website Build"
    }
  ],
  onSelectService,
  ariaLabel,
  className,
}: PricingCardsProps) {
  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>

        <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2">
          {plans.map((plan, index) => (
            <DepthTiltCard key={plan.title} maxTilt={6} className="h-full">
              <BlurReveal as="article" delay={(index % 2) * 0.1} className="kit-card flex h-full flex-col justify-between gap-6 p-[1.375rem] lg:p-8">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b border-border pb-4">
                    <p aria-hidden="true" className="font-mono text-[length:var(--text-label)] text-muted-foreground">{`[ ${pad(index + 1)} ]`}</p>
                    <span className="font-mono text-[length:var(--text-small)] uppercase tracking-wider text-muted-foreground">Plan</span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="text-balance text-[length:var(--text-h2)] font-light">{plan.title}</h3>
                    <div className="flex items-baseline gap-2 pt-1">
                      <span className="font-sans text-[length:var(--text-h1)] font-medium leading-none tracking-tight">{plan.price}</span>
                      {plan.period && (
                        <span className="font-mono text-[length:var(--text-small)] text-muted-foreground">{plan.period}</span>
                      )}
                    </div>
                  </div>

                  <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
                    {plan.description}
                  </p>

                  {plan.features && plan.features.length > 0 && (
                    <ul className="flex flex-col gap-2.5 border-t border-border pt-4 text-[length:var(--text-small)] text-muted-foreground">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2.5">
                          <svg className="size-4 shrink-0 text-foreground" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <path d="M13.3332 4L5.99984 11.3333L2.6665 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-4 border-t border-border">
                  <StarButton
                    text={plan.buttonText ?? "Book a service"}
                    href={plan.href ?? "#contact"}
                    onClick={(e) => {
                      if (onSelectService) {
                        e.preventDefault();
                        onSelectService(plan.title);
                      }
                    }}
                    className="w-full"
                  />
                </div>
              </BlurReveal>
            </DepthTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
