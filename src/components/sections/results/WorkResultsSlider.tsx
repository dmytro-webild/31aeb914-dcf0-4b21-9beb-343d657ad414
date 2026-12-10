import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  X,
  TrendingUp,
  ShieldCheck,
  Zap,
  Grid,
  Layers,
  CheckCircle2,
  BarChart3,
  Globe
} from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";
import { usePreloadImages } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
const pad = (n: number) => String(n).padStart(2, "0");

export type WorkResultItem = {
  id: string;
  title: string;
  category: "Revenue Audit" | "Lead Dashboard" | "Client Website";
  client: string;
  domain?: string;
  imageSrc: string;
  imageAlt: string;
  stat: string;
  statLabel: string;
  highlight: string;
  details?: string;
  tags: string[];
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
    id: "revenue-audit-jays",
    title: "Revenue Opportunity & Leakage Audit",
    category: "Revenue Audit",
    client: "Jays Air & Heat — Melbourne, FL",
    domain: "jaysairandheat.com",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3LP18bpb5AeskEeD7qvFHlexl7S/uploaded-1796866283416-xoc65lsq.png",
    imageAlt: "Revenue Opportunity Report Before and After SPK Receptionist implementation",
    stat: "$70,000/mo",
    statLabel: "Leakage Recovered",
    highlight: "Demonstrated a drop in estimated monthly revenue leakage from ~$72,000/mo down to ~$2,000/mo through 24/7 phone and lead response.",
    details: "Modeled from HVAC market service mix, capturing high-value install and replacement calls previously lost to voicemail.",
    tags: ["24/7 Response", "Revenue Protection", "HVAC Audit"]
  },
  {
    id: "leadgen-dashboard",
    title: "Spkleadgen Opportunity Radar Dashboard",
    category: "Lead Dashboard",
    client: "SPK Lead Intelligence Platform",
    domain: "spkleadgen.com",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3LP18bpb5AeskEeD7qvFHlexl7S/uploaded-1796866283417-lt4mmrva.jpg",
    imageAlt: "Spkleadgen opportunity radar dashboard showing workspace leads and revenue gaps",
    stat: "$23,441",
    statLabel: "Monthly Revenue Gap Captured",
    highlight: "Live workspace analytics tracking incoming leads, response speeds, and modeled conversion gaps across active client accounts.",
    details: "Automated loss analysis engine monitoring lead conversion velocity and missed opportunity revenue.",
    tags: ["Opportunity Radar", "Lead Intelligence", "Loss Analysis"]
  },
  {
    id: "miami-skin-spa",
    title: "Miami Skin Spa — Live Reception Site",
    category: "Client Website",
    client: "Miami Skin Spa — Miami, FL",
    domain: "miamiskinspa.com",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3LP18bpb5AeskEeD7qvFHlexl7S/uploaded-1796866283417-fj8kh2xe.jpg",
    imageAlt: "Miami Skin Spa live website with 24/7 receptionist booking integration",
    stat: "24/7",
    statLabel: "Facial & Spa Booking Coverage",
    highlight: "Single-page aesthetic medical spa site with 24/7 automated call answering and direct appointment booking.",
    details: "Features instant treatment scheduling for facials, peels, and skincare packages with continuous receptionist availability.",
    tags: ["Med Spa", "24/7 Answering", "Instant Booking"]
  },
  {
    id: "harborview-dental",
    title: "Harborview Dental — Live Reception Site",
    category: "Client Website",
    client: "Harborview Dental — Tampa, FL",
    domain: "harborviewdental.com",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3LP18bpb5AeskEeD7qvFHlexl7S/uploaded-1796866283418-vg4eaduy.jpg",
    imageAlt: "Harborview Dental client website showing 24/7 receptionist call answering",
    stat: "100%",
    statLabel: "After-Hours & Emergency Call Capture",
    highlight: "Dental practice booking engine capturing new patient inquiries, routine cleanings, and emergency dental routing.",
    details: "Eliminates missed patient calls with automated phone intake and calendar booking synchronization.",
    tags: ["Dental Practice", "Family Dentistry", "Tampa, FL"]
  },
  {
    id: "spk-reception-websites",
    title: "SPK Receptionist — Client Sites Portfolio",
    category: "Client Website",
    client: "SPK Receptionist Work Showcase",
    domain: "spkreception.com",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3LP18bpb5AeskEeD7qvFHlexl7S/uploaded-1796866283418-oq3n3y1f.jpg",
    imageAlt: "SPK Receptionist client websites overview: Small sites with one job, the booking",
    stat: "1 Job",
    statLabel: "High-Converting Reception Sites",
    highlight: "Every client website engineered by SPK Receptionist focuses on a single mission: converting visitors into booked calls.",
    details: "Streamlined single-page architecture built around client services, business hours, phone contact, and instant booking.",
    tags: ["Client Websites", "Booking Engine", "SPK Portfolio"]
  }
];

const CATEGORIES = ["All Results", "Revenue Audit", "Lead Dashboard", "Client Website"] as const;

export default function WorkResultsSlider({
  tag = "Proven Results",
  title = "Past Work of spkreception.com",
  description = "Explore real revenue audits, opportunity radar analytics, and high-converting client reception websites built by SPK Receptionist.",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: WorkResultsSliderProps) {
  const reduce = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All Results");
  const [viewMode, setViewMode] = useState<"widget" | "slider">("widget");
  const [activeItemId, setActiveItemId] = useState<string>(items[0]?.id || "");
  const [activeModalItem, setActiveModalItem] = useState<WorkResultItem | null>(null);

  const filteredItems = items.filter(
    (item) => selectedCategory === "All Results" || item.category === selectedCategory
  );

  const activeItem = items.find((i) => i.id === activeItemId) || filteredItems[0] || items[0];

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
  const [snaps, setSnaps] = useState(filteredItems.length);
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
        {/* Header section with badge & metrics counter */}
        <div className="flex flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--background)_88%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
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
              <span>5 Client Case Studies & Audits</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <BlurReveal
                as="h2"
                words={title}
                delay={0.05}
                className="max-w-[24ch] text-balance text-[length:var(--text-h1)] font-light leading-tight"
              />
              {description && (
                <BlurReveal
                  as="p"
                  delay={0.15}
                  className="mt-3 max-w-[38rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground"
                >
                  {description}
                </BlurReveal>
              )}
            </div>

            {/* Overall Metrics Summary Pills */}
            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
              <div className="border border-border bg-background/60 p-3 backdrop-blur-sm">
                <span className="block font-mono text-[length:var(--text-small)] text-muted-foreground">Leakage Saved</span>
                <span className="font-mono text-[clamp(1.1rem,1.8vw,1.4rem)] text-accent">~$70K/mo</span>
              </div>
              <div className="border border-border bg-background/60 p-3 backdrop-blur-sm">
                <span className="block font-mono text-[length:var(--text-small)] text-muted-foreground">Response Rate</span>
                <span className="font-mono text-[clamp(1.1rem,1.8vw,1.4rem)] text-foreground">24/7 Live</span>
              </div>
            </div>
          </div>

          {/* Category Filter Tabs & View Mode Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "cursor-pointer px-3.5 py-1.5 font-mono text-[length:var(--text-small)] transition-all duration-200",
                    selectedCategory === cat
                      ? "border border-accent bg-accent/10 text-accent shadow-sm"
                      : "border border-border bg-background/50 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Switcher View Modes */}
            <div className="flex items-center gap-1.5 border border-border bg-background/60 p-1">
              <button
                type="button"
                onClick={() => setViewMode("widget")}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1 font-mono text-[length:var(--text-small)] transition-colors",
                  viewMode === "widget"
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Grid className="size-3.5" />
                <span>Widget Display</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("slider")}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1 font-mono text-[length:var(--text-small)] transition-colors",
                  viewMode === "slider"
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Layers className="size-3.5" />
                <span>Carousel View</span>
              </button>
            </div>
          </div>
        </div>

        {/* WIDGET DISPLAY MODE */}
        {viewMode === "widget" && (
          <div className="flex flex-col gap-6">
            {/* Featured Result Inspection Widget Card */}
            <BlurReveal className="kit-card relative overflow-hidden border border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] p-5 lg:p-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left side: Image Showcase with expand trigger */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                  <div className="relative isolate aspect-[16/10] w-full overflow-hidden border border-border bg-neutral-950">
                    <Media
                      src={activeItem.imageSrc}
                      alt={activeItem.imageAlt}
                      loading="eager"
                      decoding="async"
                      className="size-full object-contain transition-transform duration-500 hover:scale-[1.01]"
                    />

                    {/* Top status tag overlay */}
                    <div className="absolute top-3 left-3 flex items-center gap-2 border border-border bg-background/90 px-3 py-1 font-mono text-[length:var(--text-small)] text-foreground backdrop-blur-md">
                      <Zap className="size-3.5 text-accent" />
                      <span>{activeItem.category}</span>
                    </div>

                    {/* Expand report button */}
                    <button
                      type="button"
                      onClick={() => setActiveModalItem(activeItem)}
                      className="absolute bottom-3 right-3 flex items-center gap-2 border border-border bg-background/90 px-3 py-1.5 font-mono text-[length:var(--text-small)] text-foreground backdrop-blur-md transition-colors hover:bg-foreground hover:text-background"
                      title="Expand full high-resolution image"
                    >
                      <Maximize2 className="size-3.5" />
                      <span>Expand Image</span>
                    </button>
                  </div>

                  {activeItem.domain && (
                    <div className="flex items-center justify-between font-mono text-[length:var(--text-small)] text-muted-foreground px-1">
                      <div className="flex items-center gap-1.5">
                        <Globe className="size-3.5 text-accent" />
                        <span>Client Domain: <strong className="text-foreground">{activeItem.domain}</strong></span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-accent">
                        <CheckCircle2 className="size-3.5" /> Verified Work
                      </span>
                    </div>
                  )}
                </div>

                {/* Right side: Detailed Audit / Website Metrics */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 font-mono text-[length:var(--text-small)] text-accent">
                      <BarChart3 className="size-4" />
                      <span>{activeItem.client}</span>
                    </div>

                    <h3 className="text-[length:var(--text-h2)] font-light leading-snug">
                      {activeItem.title}
                    </h3>

                    {/* Highlight Metric */}
                    <div className="border-l-2 border-accent bg-accent/5 p-4">
                      <span className="block font-mono text-[clamp(1.6rem,2.5vw,2.4rem)] font-light text-accent">
                        {activeItem.stat}
                      </span>
                      <span className="mt-1 block font-mono text-[length:var(--text-small)] uppercase tracking-wider text-muted-foreground">
                        {activeItem.statLabel}
                      </span>
                    </div>

                    <p className="text-[length:var(--text-body)] leading-relaxed text-foreground">
                      {activeItem.highlight}
                    </p>

                    {activeItem.details && (
                      <p className="font-mono text-[length:var(--text-small)] leading-normal text-muted-foreground border-t border-border/60 pt-3">
                        {activeItem.details}
                      </p>
                    )}
                  </div>

                  {/* Tags & Action */}
                  <div className="flex flex-col gap-4 border-t border-border pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {activeItem.tags.map((t, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 border border-border/70 bg-background px-2.5 py-1 font-mono text-[length:var(--text-small)] text-muted-foreground"
                        >
                          <ShieldCheck className="size-3.5 text-accent" />
                          {t}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveModalItem(activeItem)}
                      className="btn-primary w-full justify-center py-2.5 font-mono text-[length:var(--text-small)] uppercase"
                    >
                      Inspect Audit & Full Image
                    </button>
                  </div>
                </div>
              </div>
            </BlurReveal>

            {/* Grid selector thumbnails for all 5 result items */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {filteredItems.map((item, index) => {
                const isActive = item.id === activeItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveItemId(item.id)}
                    className={cn(
                      "group relative flex flex-col justify-between border text-left p-3 transition-all duration-300",
                      isActive
                        ? "border-accent bg-accent/10 shadow-lg ring-1 ring-accent/50"
                        : "border-border bg-[color-mix(in_srgb,var(--background)_95%,transparent)] hover:border-foreground/40 hover:bg-background/80"
                    )}
                  >
                    <div className="flex flex-col gap-2.5">
                      {/* Image Thumbnail */}
                      <div className="relative isolate aspect-[16/10] w-full overflow-hidden border border-border bg-neutral-950">
                        <Media
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                        <span className="absolute top-2 left-2 font-mono text-[10px] border border-border bg-background/90 px-1.5 py-0.5 text-foreground">
                          {pad(index + 1)}
                        </span>
                      </div>

                      {/* Info */}
                      <div>
                        <span className="block font-mono text-[11px] uppercase tracking-wider text-accent">
                          {item.category}
                        </span>
                        <h4 className="line-clamp-2 text-[length:var(--text-small)] font-normal text-foreground leading-snug mt-1">
                          {item.title}
                        </h4>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-2 font-mono text-[11px]">
                      <span className="text-accent font-medium">{item.stat}</span>
                      <span className="text-muted-foreground group-hover:text-foreground">Select →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* SLIDER CAROUSEL MODE */}
        {viewMode === "slider" && (
          <div className="kit-card flex flex-col gap-6 p-[1.375rem] lg:p-8">
            <div ref={emblaRef} className="overflow-hidden">
              <div className="flex -ml-4 md:-ml-6">
                {filteredItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 md:pl-6 lg:basis-[80%]"
                  >
                    <article className="group relative flex h-full flex-col justify-between border border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-5 lg:p-7">
                      <div className="flex flex-col gap-5">
                        {/* Top bar */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                          <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">
                            {`[ ${pad(index + 1)} / ${pad(filteredItems.length)} ]`}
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
                          <p className="font-mono text-[length:var(--text-small)] text-muted-foreground">
                            {item.client}
                          </p>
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
                          <div className="md:col-span-4 border-l-2 border-accent pl-4">
                            <p className="font-mono text-[clamp(1.5rem,2.5vw,2.25rem)] font-light leading-none tracking-tight text-accent">
                              {item.stat}
                            </p>
                            <p className="mt-1.5 font-mono text-[length:var(--text-small)] text-muted-foreground">
                              {item.statLabel}
                            </p>
                          </div>
                          <div className="md:col-span-8 flex flex-col gap-2">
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
                    </article>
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
        )}
      </div>

      {/* High-Res Modal Lightbox */}
      <AnimatePresence>
        {activeModalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md md:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col border border-border bg-background p-4 shadow-2xl md:p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[length:var(--text-small)] uppercase tracking-wider text-accent">
                    {activeModalItem.category} — {activeModalItem.client}
                  </span>
                  <h3 className="text-[length:var(--text-h3)] font-light">
                    {activeModalItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModalItem(null)}
                  className="flex size-9 items-center justify-center border border-border transition-colors hover:bg-foreground hover:text-background"
                  aria-label="Close modal"
                >
                  <X className="size-5" />
                </button>
              </div>
              <div className="relative flex-1 overflow-auto border border-border bg-neutral-950 p-2">
                <img
                  src={activeModalItem.imageSrc}
                  alt={activeModalItem.imageAlt}
                  className="mx-auto h-auto max-h-[72vh] w-full object-contain"
                />
              </div>
              <div className="mt-4 flex flex-col gap-2 border-t border-border pt-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[length:var(--text-body)] text-muted-foreground sm:max-w-[70%]">
                  {activeModalItem.highlight}
                </p>
                <div className="font-mono text-[length:var(--text-small)] text-accent font-semibold">
                  {activeModalItem.stat} ({activeModalItem.statLabel})
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
