import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Maximize2, X, TrendingUp, ShieldCheck, Zap } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";
import { usePreloadImages } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
const pad = (n: number) => String(n).padStart(2, "0");

export type WorkResultItem = {
  title: string;
  category: string;
  client?: string;
  imageSrc: string;
  imageAlt: string;
  stat?: string;
  statLabel?: string;
  highlight: string;
  tags?: string[];
};

export type WorkResultsSliderProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: WorkResultItem[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: WorkResultItem[] = [
  {
    title: "Revenue Opportunity & Leakage Audit",
    category: "Revenue Optimization Report",
    client: "Jays Air & Heat — Melbourne, FL",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3LP18bpb5AeskEeD7qvFHlexl7S/uploaded-1796865898613-ooqxm9f4.png",
    imageAlt: "Revenue Opportunity Report Before and After SPK Receptionist implementation",
    stat: "$70,000/mo",
    statLabel: "Leakage Recovered",
    highlight: "Demonstrated a drop in estimated monthly revenue leakage from ~$72,000/mo down to ~$2,000/mo through 24/7 phone and lead response.",
    tags: ["24/7 Response", "Revenue Protection", "HVAC Case Study"],
  },
  {
    title: "Spkleadgen Opportunity Radar Dashboard",
    category: "Lead Tracking & Intelligence",
    client: "SPK Lead Intelligence Platform",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3LP18bpb5AeskEeD7qvFHlexl7S/uploaded-1796865898614-yyae8ztb.jpg",
    imageAlt: "Spkleadgen opportunity radar dashboard showing workspace leads and revenue gaps",
    stat: "$23,441",
    statLabel: "Monthly Revenue Gap Captured",
    highlight: "Live workspace analytics tracking incoming leads, response speeds, and modelled conversion gaps across active business clients.",
    tags: ["Lead Radar", "Analytics", "Workflow Automation"],
  },
  {
    title: "Dedicated On-Site Receptionist & Host",
    category: "Concierge & Hospitality",
    client: "Commercial Property Client",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3LP18bpb5AeskEeD7qvFHlexl7S/uploaded-1796865898616-mmah9ktg.webp",
    imageAlt: "Dedicated SPK receptionist staff delivering 24/7 front desk concierge service",
    stat: "100%",
    statLabel: "Inbound Lead & Visitor Coverage",
    highlight: "High-touch on-site concierge combined with tablet check-in software for frictionless visitor management and NDA compliance.",
    tags: ["On-Site Staffing", "24/7 Reception", "Visitor Management"],
  },
];

export default function WorkResultsSlider({
  tag = "Proven Impact",
  title = "Results of SPK Reception Work",
  description = "Explore real revenue audits, opportunity radar analytics, and high-touch concierge operations powered by SPK Reception.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: WorkResultsSliderProps) {
  const reduce = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    duration: reduce ? 0 : 35,
  });
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "150%");

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [current, setCurrent] = useState(0);
  const [snaps, setSnaps] = useState(items.length);
  const [activeModalItem, setActiveModalItem] = useState<WorkResultItem | null>(null);
  const progress = useMotionValue(0);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
    setCurrent(emblaApi.selectedScrollSnap());
    setSnaps(emblaApi.scrollSnapList().length);
  }, [emblaApi]);

  const track = useCallback(() => {
    if (!emblaApi) return;
    const count = emblaApi.scrollSnapList().length;
    progress.set(count > 1 ? Math.min(1, Math.max(0, emblaApi.scrollProgress())) : 1);
  }, [emblaApi, progress]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    track();
    emblaApi.on("select", sync).on("reInit", sync).on("scroll", track).on("reInit", track);
    return () => {
      emblaApi.off("select", sync).off("reInit", sync).off("scroll", track).off("reInit", track);
    };
  }, [emblaApi, sync, track]);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? title}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Header box */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {tag && (
              <BlurReveal
                as="p"
                className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground"
              >
                {tag}
              </BlurReveal>
            )}
            <div className="flex items-center gap-2 font-mono text-[length:var(--text-small)] text-accent">
              <TrendingUp className="size-4" />
              <span>Measurable ROI & Case Studies</span>
            </div>
          </div>
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[22ch] text-balance text-[length:var(--text-h1)] font-light" />
          {description && (
            <BlurReveal
              as="p"
              delay={0.15}
              className="max-w-[36rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground"
            >
              {description}
            </BlurReveal>
          )}
        </div>

        {/* Carousel container */}
        <div className="kit-card flex flex-col gap-6 p-[1.375rem] lg:p-8">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex -ml-4 md:-ml-6">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 md:pl-6 lg:basis-[82%]"
                >
                  <BlurReveal
                    as="article"
                    delay={Math.min(index, 2) * 0.1}
                    className="group relative flex h-full flex-col justify-between border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-5 lg:p-7"
                  >
                    <div className="flex flex-col gap-5">
                      {/* Top bar: counter & category */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                        <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">
                          {`[ ${pad(index + 1)} ]`}
                        </span>
                        <span className="inline-flex items-center gap-1.5 border border-border bg-background/80 px-3 py-1 font-mono text-[length:var(--text-small)] text-foreground">
                          <Zap className="size-3.5 text-accent" />
                          {item.category}
                        </span>
                      </div>

                      {/* Title & Client */}
                      <div className="flex flex-col gap-1">
                        <h3 className="text-balance text-[length:var(--text-h2)] font-light leading-snug">
                          {item.title}
                        </h3>
                        {item.client && (
                          <p className="font-mono text-[length:var(--text-small)] text-muted-foreground">
                            {item.client}
                          </p>
                        )}
                      </div>

                      {/* Image display with expand button */}
                      <div className="relative isolate aspect-[16/9] w-full overflow-hidden border border-border bg-neutral-950">
                        <Media
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                        <button
                          type="button"
                          onClick={() => setActiveModalItem(item)}
                          className="absolute bottom-3 right-3 flex items-center gap-2 border border-border bg-background/90 px-3 py-1.5 font-mono text-[length:var(--text-small)] text-foreground backdrop-blur-md transition-colors hover:bg-foreground hover:text-background"
                          title="Click to view full image report"
                        >
                          <Maximize2 className="size-3.5" />
                          <span>Expand Report</span>
                        </button>
                      </div>

                      {/* Stat & Highlight */}
                      <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-12 md:items-center">
                        {item.stat && (
                          <div className="md:col-span-4 border-l border-accent pl-4">
                            <p className="font-mono text-[clamp(1.5rem,2.5vw,2.25rem)] font-light leading-none tracking-tight text-accent">
                              {item.stat}
                            </p>
                            {item.statLabel && (
                              <p className="mt-1.5 font-mono text-[length:var(--text-small)] text-muted-foreground">
                                {item.statLabel}
                              </p>
                            )}
                          </div>
                        )}
                        <div className={cn("flex flex-col gap-2", item.stat ? "md:col-span-8" : "md:col-span-12")}>
                          <p className="text-balance text-[length:var(--text-body)] leading-relaxed text-foreground">
                            {item.highlight}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Tags footer */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                        {item.tags.map((t, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1.5 border border-border/60 bg-muted/30 px-2.5 py-1 font-mono text-[length:var(--text-small)] text-muted-foreground"
                          >
                            <ShieldCheck className="size-3.5 text-accent/80" />
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </BlurReveal>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Navigation Footer */}
          <div className="flex items-center gap-6 border-t border-border pt-4">
            <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] tabular-nums">
              {`${pad(current + 1)} / ${pad(snaps)}`}
            </p>
            <div aria-hidden="true" className="relative h-px min-w-0 flex-1 bg-border">
              <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-foreground will-change-transform" />
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous result slide"
                disabled={!canPrev}
                onClick={() => emblaApi?.scrollPrev()}
                className="flex size-10 cursor-pointer items-center justify-center border border-border transition-colors duration-300 hover:bg-foreground hover:text-background disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-foreground"
              >
                <ArrowLeft className="size-4" strokeWidth={1.4} />
              </button>
              <button
                type="button"
                aria-label="Next result slide"
                disabled={!canNext}
                onClick={() => emblaApi?.scrollNext()}
                className="flex size-10 cursor-pointer items-center justify-center border border-border transition-colors duration-300 hover:bg-foreground hover:text-background disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-foreground"
              >
                <ArrowRight className="size-4" strokeWidth={1.4} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* High-Res Modal Lightbox */}
      <AnimatePresence>
        {activeModalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] max-w-5xl flex-col border border-border bg-background p-4 shadow-2xl md:p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[length:var(--text-small)] uppercase tracking-wider text-accent">
                    {activeModalItem.category}
                  </span>
                  <h3 className="text-[length:var(--text-h3)] font-light">
                    {activeModalItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModalItem(null)}
                  className="flex size-9 items-center justify-center border border-border transition-colors hover:bg-foreground hover:text-background"
                >
                  <X className="size-5" />
                </button>
              </div>
              <div className="relative flex-1 overflow-auto border border-border bg-neutral-950 p-2">
                <img
                  src={activeModalItem.imageSrc}
                  alt={activeModalItem.imageAlt}
                  className="mx-auto h-auto max-h-[70vh] w-full object-contain"
                />
              </div>
              <div className="mt-4 flex flex-col gap-1 border-t border-border pt-3">
                <p className="text-[length:var(--text-body)] text-muted-foreground">
                  {activeModalItem.highlight}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
