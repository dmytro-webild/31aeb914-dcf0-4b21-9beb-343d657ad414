import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";

type HeroDriftProps = {
  title?: string;
  description?: string;
  tags?: string[];
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  introDelay?: number;
  onSelectService?: (service: string) => void;
  className?: string;
};

export default function HeroDrift({
  title = "More calls. Every one answered.",
  description = "We build websites that get your phone ringing, and an AI receptionist that answers every call 24/7 and books the job.",
  tags = ["Website builds", "AI receptionist", "24/7 answering"],
  primaryButton = { text: "Book a service", href: "#contact" },
  secondaryButton = { text: "See services", href: "#services" },
  introDelay = 0,
  onSelectService,
  className,
}: HeroDriftProps) {
  return (
    <section aria-label="Introduction" data-drift="hero" className={`relative min-h-svh py-16 lg:py-20 overflow-x-clip ${className ?? ""}`}>
      <div className="mx-auto flex h-full min-h-[calc(100svh-5rem)] w-[var(--container)] flex-col justify-between pt-20 lg:pt-[12svh] pb-8">
        <BlurReveal as="h1" words={title} delay={introDelay} className="max-w-[14ch] text-balance text-[length:var(--text-display)]" />
        <div className="relative mt-8 lg:mt-10">
          <div aria-hidden="true" className="absolute -left-[50vw] -right-[50vw] top-0 h-px bg-border lg:bg-[linear-gradient(90deg,var(--border)_0_33%,transparent_33%_67%,var(--border)_67%)]" />
          <div className="flex flex-col gap-6 pt-6 lg:gap-7 lg:pt-7">
            {description && (
              <BlurReveal as="p" delay={introDelay + 0.15} className="max-w-[28rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground leading-[1.4] tracking-[0.01em]">
                {description}
              </BlurReveal>
            )}

            {/* Service Choice Cards */}
            <BlurReveal delay={introDelay + 0.25} className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5 my-1">
              <a
                href="#contact"
                onClick={(e) => {
                  if (onSelectService) {
                    e.preventDefault();
                    onSelectService("AI Receptionist");
                  }
                }}
                className="kit-card group p-5 lg:p-6 flex flex-col justify-between transition-all duration-300 hover:border-accent hover:bg-[color-mix(in_srgb,var(--background)_75%,var(--accent)_10%)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-[length:var(--text-h3)] font-light text-foreground group-hover:text-accent transition-colors">
                      AI Receptionist
                    </h3>
                    <span className="font-mono text-accent text-xl group-hover:translate-x-1.5 transition-transform duration-300">
                      →
                    </span>
                  </div>
                  <p className="text-[length:var(--text-body)] text-muted-foreground mt-2 font-sans leading-relaxed">
                    Answers every call 24/7 and books the job
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between font-mono text-[length:var(--text-small)]">
                  <span className="text-muted-foreground uppercase text-[length:var(--text-label)]">Price</span>
                  <span className="font-semibold text-accent">$400/month</span>
                </div>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  if (onSelectService) {
                    e.preventDefault();
                    onSelectService("Website Build");
                  }
                }}
                className="kit-card group p-5 lg:p-6 flex flex-col justify-between transition-all duration-300 hover:border-accent hover:bg-[color-mix(in_srgb,var(--background)_75%,var(--accent)_10%)] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-[length:var(--text-h3)] font-light text-foreground group-hover:text-accent transition-colors">
                      Website Build
                    </h3>
                    <span className="font-mono text-accent text-xl group-hover:translate-x-1.5 transition-transform duration-300">
                      →
                    </span>
                  </div>
                  <p className="text-[length:var(--text-body)] text-muted-foreground mt-2 font-sans leading-relaxed">
                    A website that gets your phone ringing
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between font-mono text-[length:var(--text-small)]">
                  <span className="text-muted-foreground uppercase text-[length:var(--text-label)]">Price</span>
                  <span className="font-semibold text-accent">$600 one-time or $400/month</span>
                </div>
              </a>
            </BlurReveal>

            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              {tags.length > 0 && (
                <BlurReveal delay={introDelay + 0.35} className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[length:var(--text-label)] text-muted-foreground lg:text-[length:var(--text-small)]">
                  {tags.map((tag, i) => (
                    <div key={tag} className="flex items-center gap-4">
                      {i > 0 && <div aria-hidden="true" className="hidden size-1 rounded-full bg-current lg:block" />}
                      <p className="whitespace-nowrap uppercase">{tag}</p>
                    </div>
                  ))}
                </BlurReveal>
              )}
              <BlurReveal delay={introDelay + 0.45} className="flex w-full flex-col gap-1.5 lg:w-auto lg:flex-row">
                <StarButton text={primaryButton.text} href={primaryButton.href} className="w-full lg:w-auto" />
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary w-full lg:w-auto">
                    <p className="btn-label">{secondaryButton.text}</p>
                  </a>
                )}
              </BlurReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
