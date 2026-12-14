import { useState, useEffect, useRef, useCallback } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";
import { ChevronLeft, ChevronRight, AlertCircle, TrendingUp, Building2 } from "lucide-react";

export interface ReportCard {
  id: string;
  trade: string;
  city: string;
  before: {
    amount: string;
    subtext: string;
  };
  after: {
    label?: string;
    amount: string;
    subtext: string;
  };
  stats?: {
    net?: string;
    returnOnPlan?: string;
    planOnly?: string;
  };
}

const REPORT_CARDS: ReportCard[] = [
  {
    id: "hvac-melbourne",
    trade: "HVAC",
    city: "Melbourne, FL",
    before: {
      amount: "~$51,000/mo",
      subtext: "up to $72,000/mo",
    },
    after: {
      label: "Remaining leak with SPK",
      amount: "~$2,000/mo",
      subtext: "Leakage drops from ~35% to ~1%",
    },
    stats: {
      planOnly: "Plan: $400/mo",
    },
  },
  {
    id: "roofing-atlanta",
    trade: "Roofing",
    city: "Atlanta, GA",
    before: {
      amount: "~$47,000/mo",
      subtext: "31% of new-customer demand, up to $70,000/mo",
    },
    after: {
      amount: "+$6,600/mo",
      subtext: "Conservative case +$2,700/mo",
    },
    stats: {
      net: "$6,200/mo",
      returnOnPlan: "16x",
    },
  },
  {
    id: "plumbing-doral",
    trade: "Plumbing",
    city: "Doral, FL",
    before: {
      amount: "~$35,000/mo",
      subtext: "35%, up to $57,000/mo",
    },
    after: {
      amount: "+$4,900/mo",
      subtext: "Conservative case +$1,800/mo",
    },
    stats: {
      net: "$4,500/mo",
      returnOnPlan: "12x",
    },
  },
  {
    id: "hvac-brooklyn",
    trade: "HVAC",
    city: "Brooklyn, NY",
    before: {
      amount: "~$36,000/mo",
      subtext: "35%, up to $54,000/mo",
    },
    after: {
      amount: "+$5,000/mo",
      subtext: "Conservative case +$2,500/mo",
    },
    stats: {
      net: "$4,600/mo",
      returnOnPlan: "12x",
    },
  },
  {
    id: "roofing-carlstadt",
    trade: "Roofing",
    city: "Carlstadt, NJ",
    before: {
      amount: "~$14,000/mo",
      subtext: "31%, up to $23,000/mo",
    },
    after: {
      amount: "+$2,000/mo",
      subtext: "Conservative case +$800/mo",
    },
    stats: {
      net: "$1,600/mo",
      returnOnPlan: "5x",
    },
  },
  {
    id: "roofing-miami",
    trade: "Roofing",
    city: "Miami, FL",
    before: {
      amount: "~$35,000/mo",
      subtext: "31%, up to $52,000/mo",
    },
    after: {
      amount: "+$4,900/mo",
      subtext: "Conservative case +$2,400/mo",
    },
    stats: {
      net: "$4,500/mo",
      returnOnPlan: "12x",
    },
  },
  {
    id: "plumbing-new-york",
    trade: "Plumbing",
    city: "New York, NY",
    before: {
      amount: "~$56,000/mo",
      subtext: "35%, up to $73,000/mo",
    },
    after: {
      amount: "+$7,800/mo",
      subtext: "Conservative case +$3,100/mo",
    },
    stats: {
      net: "$7,400/mo",
      returnOnPlan: "19x",
    },
  },
];

interface SampleRevenueReportsProps {
  onSelectService?: (service: string) => void;
  className?: string;
}

export default function SampleRevenueReports({
  onSelectService,
  className = "",
}: SampleRevenueReportsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + REPORT_CARDS.length) % REPORT_CARDS.length);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % REPORT_CARDS.length);
  }, []);

  // Auto-advance every 4.5 seconds when not hovered
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [isHovered, handleNext]);

  // Mouse tilt handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 12,
      rotateY: x * 12,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  const getCardStyle = (index: number) => {
    const total = REPORT_CARDS.length;
    let diff = (index - activeIndex + total) % total;
    if (diff > total / 2) diff -= total;

    const isMobile = windowWidth < 640;
    const isTablet = windowWidth < 1024;

    if (diff === 0) {
      return {
        transform: `perspective(1000px) translate3d(0, 0, 0) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(1)`,
        opacity: 1,
        zIndex: 30,
        pointerEvents: "auto" as const,
        filter: "brightness(1)",
      };
    }

    const absDiff = Math.abs(diff);
    const sign = Math.sign(diff);

    if (absDiff === 1) {
      const translateX = isMobile ? sign * 45 : isTablet ? sign * 220 : sign * 350;
      const translateZ = isMobile ? -60 : -160;
      const rotateY = isMobile ? -sign * 12 : -sign * 26;
      const scale = isMobile ? 0.92 : 0.85;
      return {
        transform: `perspective(1000px) translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
        opacity: isMobile ? 0.25 : 0.65,
        zIndex: 20,
        pointerEvents: "auto" as const,
        filter: "brightness(0.7)",
      };
    }

    if (absDiff === 2) {
      const translateX = isMobile ? sign * 80 : isTablet ? sign * 380 : sign * 600;
      const translateZ = isMobile ? -120 : -320;
      const rotateY = isMobile ? -sign * 20 : -sign * 42;
      const scale = isMobile ? 0.8 : 0.7;
      return {
        transform: `perspective(1000px) translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
        opacity: isMobile ? 0.05 : 0.35,
        zIndex: 10,
        pointerEvents: "auto" as const,
        filter: "brightness(0.4)",
      };
    }

    return {
      transform: `perspective(1000px) translate3d(${sign * 750}px, 0, -500px) scale(0.5)`,
      opacity: 0,
      zIndex: 0,
      pointerEvents: "none" as const,
      filter: "brightness(0)",
    };
  };

  return (
    <section
      aria-label="Sample Revenue Reports"
      className={`relative py-[var(--section-space)] text-foreground overflow-hidden ${className}`}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Header matching site layout */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <BlurReveal
            as="p"
            className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground"
          >
            SAMPLE REVENUE REPORTS
          </BlurReveal>
          <BlurReveal
            as="h2"
            words="See what missed calls could be costing"
            delay={0.05}
            className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light"
          />
          <BlurReveal
            as="p"
            delay={0.15}
            className="max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground"
          >
            Examples of the before and after report we prepare for local service businesses. Business names are hidden.
          </BlurReveal>
        </div>

        {/* 3D Animated Carousel Container */}
        <div
          className="relative my-4 flex h-[550px] sm:h-[590px] w-full items-center justify-center select-none"
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{ perspective: "1200px" }}
        >
          {REPORT_CARDS.map((card, index) => {
            const style = getCardStyle(index);
            const isActive = index === activeIndex;

            return (
              <div
                key={card.id}
                onClick={() => setActiveIndex(index)}
                className={`absolute w-[min(90vw,420px)] cursor-pointer ${
                  isActive ? "cursor-grab active:cursor-grabbing" : ""
                }`}
                style={{
                  ...style,
                  transformStyle: "preserve-3d",
                  transition:
                    isActive && isHovered
                      ? "opacity 500ms ease-out, filter 500ms ease-out"
                      : "all 500ms ease-out",
                }}
              >
                <article className="kit-card relative flex flex-col justify-between gap-4 p-5 lg:p-6 hover:border-accent/40 transition-colors duration-300">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-border pb-3">
                    <div className="flex items-center gap-2">
                      <Building2 className="size-4 text-accent" />
                      <h3 className="font-heading text-[length:var(--text-h3)] font-light text-foreground tracking-tight">
                        {card.trade} · <span className="text-muted-foreground">{card.city}</span>
                      </h3>
                    </div>
                    <span className="inline-flex items-center border border-border bg-muted/60 px-2.5 py-1 font-mono text-[length:var(--text-label)] text-accent uppercase tracking-[var(--label-tracking)]">
                      REPORT
                    </span>
                  </div>

                  {/* BEFORE Box */}
                  <div className="flex flex-col gap-1 border border-border bg-muted/40 p-3.5 sm:p-4">
                    <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground tracking-[var(--label-tracking)]">
                      <AlertCircle className="size-3.5 shrink-0 text-muted-foreground" />
                      <span>Likely modelled leak</span>
                    </div>
                    <div className="font-heading text-[length:var(--text-h2)] font-light text-foreground tracking-tight">
                      {card.before.amount}
                    </div>
                    <div className="text-[length:var(--text-small)] text-muted-foreground font-mono">
                      {card.before.subtext}
                    </div>
                  </div>

                  {/* AFTER Box */}
                  <div className="flex flex-col gap-1 border border-accent/40 bg-[color-mix(in_srgb,var(--background)_80%,var(--accent)_12%)] p-3.5 sm:p-4">
                    <div className="flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase text-accent font-medium tracking-[var(--label-tracking)]">
                      <TrendingUp className="size-3.5 shrink-0 text-accent" />
                      <span>{card.after.label ?? "Recovered with SPK (at 14% capture)"}</span>
                    </div>
                    <div className="font-heading text-[length:var(--text-h2)] font-semibold text-accent tracking-tight">
                      {card.after.amount}
                    </div>
                    <div className="text-[length:var(--text-small)] text-accent/90 font-mono">
                      {card.after.subtext}
                    </div>
                  </div>

                  {/* Stats Box under AFTER Box */}
                  {card.stats && (
                    card.stats.planOnly ? (
                      <div className="flex flex-col gap-1 border border-border bg-muted/40 p-3 sm:p-3.5">
                        <span className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground tracking-[var(--label-tracking)]">
                          {card.stats.planOnly}
                        </span>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        <div className="flex flex-col gap-1 border border-border bg-muted/40 p-3 sm:p-3.5">
                          <span className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground tracking-[var(--label-tracking)] leading-tight">
                            Net of the $400/mo plan
                          </span>
                          <div className="font-heading text-[length:var(--text-h3)] font-light text-foreground tracking-tight">
                            {card.stats.net}
                          </div>
                        </div>
                        <div className="flex flex-col gap-1 border border-border bg-muted/40 p-3 sm:p-3.5">
                          <span className="font-mono text-[length:var(--text-label)] uppercase text-muted-foreground tracking-[var(--label-tracking)] leading-tight">
                            Return on plan
                          </span>
                          <div className="font-heading text-[length:var(--text-h3)] font-semibold text-accent tracking-tight">
                            {card.stats.returnOnPlan}
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </article>
              </div>
            );
          })}
        </div>

        {/* Carousel Navigation Controls & Dots */}
        <div className="flex flex-col items-center justify-center gap-6 mt-2">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous report"
              className="flex size-11 items-center justify-center border border-border bg-background/80 text-foreground transition-all duration-300 hover:border-accent hover:text-accent focus-visible:outline-none"
            >
              <ChevronLeft className="size-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {REPORT_CARDS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Go to report ${i + 1}`}
                  className={`h-2 transition-all duration-300 ${
                    i === activeIndex
                      ? "w-8 bg-accent"
                      : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next report"
              className="flex size-11 items-center justify-center border border-border bg-background/80 text-foreground transition-all duration-300 hover:border-accent hover:text-accent focus-visible:outline-none"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          {/* Note in small text */}
          <p className="max-w-xl text-center text-[length:var(--text-small)] text-muted-foreground leading-normal font-sans">
            Modelled from public business signals, not measured revenue. The 14% capture rate is an illustrative assumption, not a guarantee. Return = recovered ÷ $400 monthly plan.
          </p>

          {/* Book AI Receptionist Button */}
          <div className="w-full max-w-xs">
            <StarButton
              text="Book AI Receptionist"
              href="#contact"
              onClick={(e) => {
                if (onSelectService) {
                  e.preventDefault();
                  onSelectService("AI Receptionist");
                }
              }}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

