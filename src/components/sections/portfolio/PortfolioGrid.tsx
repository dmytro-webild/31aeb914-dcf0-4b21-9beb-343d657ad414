import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowUpRight } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

export type PortfolioItem = {
  name: string;
  tag: string;
  url: string;
};

type PortfolioGridProps = {
  tag?: string;
  title?: string;
  subheading?: string;
  items?: PortfolioItem[];
  className?: string;
};

const DEFAULT_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    name: "Affordable Roofing Experts Group NYC",
    tag: "Roofing",
    url: "https://www.webild.io/preview/f486b5e1-8d9a-4973-a14f-acbf5867728c",
  },
  {
    name: "Charles A Dimino Inc",
    tag: "Plumbing",
    url: "https://www.webild.io/preview/81e6d610-facf-41a4-96f0-043a1d860ad6",
  },
  {
    name: "Tosi Electric",
    tag: "Electrical",
    url: "https://www.webild.io/preview/82d12149-39ed-45a1-8c3e-dd034e1b7d5b",
  },
  {
    name: "P & T Electricians Midtown",
    tag: "Electrical",
    url: "https://www.webild.io/preview/52d60c96-5b7c-404a-9283-967012d20809",
  },
  {
    name: "Paving Services",
    tag: "Paving",
    url: "https://www.webild.io/preview/b895e4eb-65b1-41f0-b28c-4b3fbc57e38d",
  },
  {
    name: "Oxford Asphalt Manufacturing & Paving Co",
    tag: "Paving",
    url: "https://www.webild.io/preview/79f2de4b-6b02-44a2-be0a-90e943af84d3",
  },
];

export default function PortfolioGrid({
  tag = "Portfolio",
  title = "Recent Work",
  subheading = "Websites we've built for local service businesses.",
  items = DEFAULT_PORTFOLIO_ITEMS,
  className,
}: PortfolioGridProps) {
  return (
    <section aria-label={title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          {subheading && (
            <BlurReveal as="p" delay={0.15} className="max-w-[32rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              {subheading}
            </BlurReveal>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <DepthTiltCard key={index} maxTilt={6} className="h-full">
              <BlurReveal
                as="article"
                delay={(index % 3) * 0.1}
                className="kit-card flex h-full flex-col justify-between gap-6 p-[1.375rem] lg:p-8 group hover:border-accent/40 transition-colors duration-300"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center border border-border bg-muted/60 px-2.5 py-1 font-mono text-[length:var(--text-label)] text-accent uppercase tracking-[var(--label-tracking)]">
                      {item.tag}
                    </span>
                    <span className="font-mono text-[length:var(--text-label)] text-muted-foreground">
                      {`[ ${pad(index + 1)} ]`}
                    </span>
                  </div>
                  <h3 className="text-balance text-[length:var(--text-h3)] font-light text-foreground mt-2 leading-tight [overflow-wrap:anywhere]">
                    {item.name}
                  </h3>
                </div>

                <div className="mt-auto border-t border-border pt-4">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full inline-flex items-center justify-between text-[length:var(--text-small)] font-medium group/btn"
                  >
                    <span>View site</span>
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>
              </BlurReveal>
            </DepthTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
