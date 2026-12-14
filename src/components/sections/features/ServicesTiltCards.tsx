import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

export type Service = {
  id?: string;
  title: string;
  description?: string;
  price?: string;
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
  buttonText?: string;
  linkText?: string;
};

type ServicesTiltCardsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Service[];
  linkText?: string;
  onSelectService?: (service: string) => void;
  ariaLabel?: string;
  className?: string;
};

const ServicesTiltCards = ({
  tag = "Services",
  title = "Built for local service businesses",
  description,
  items = [
    {
      id: "service-ai-receptionist",
      title: "AI Receptionist",
      description: "Answers every call 24/7, books jobs into your calendar, handles common questions, and texts you a summary after every call.",
      price: "$400/month",
      imageSrc: "https://img.b2bpic.net/free-photo/stylish-bearded-male-blue-jacket-using-smartphone-table-cafe_613910-8826.jpg?_wi=1",
      imageAlt: "Stylish bearded male in a blue jacket using smartphone at the table in a cafe.",
      href: "#contact",
      buttonText: "Book AI Receptionist"
    },
    {
      id: "service-website-build",
      title: "Website Build",
      description: "A fast, modern website built for your business, designed to turn visitors into calls and booked jobs.",
      price: "$600 one-time or $400/month",
      imageSrc: "https://img.b2bpic.net/free-photo/woman-using-cellphone-laptop-desk_23-2147854268.jpg?_wi=1",
      imageAlt: "Woman using cellphone over the laptop on the desk",
      href: "#contact",
      buttonText: "Book Website Build"
    }
  ],
  linkText = "Book a service",
  onSelectService,
  ariaLabel,
  className,
}: ServicesTiltCardsProps) => {
  const withImages = items.some((item) => item.imageSrc);

  return (
    <section id="services" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Heading container without blur/fade animation so it remains clearly readable */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          {tag && (
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </p>
          )}
          <h2 className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light">
            {title}
          </h2>
          {description && (
            <p className="max-w-[22.5rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        <div className={cn("grid grid-cols-1 gap-6 lg:gap-8", items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3")}>
          {items.map((item, index) => (
            <DepthTiltCard key={index} maxTilt={6} className="h-full">
              <article
                id={item.id}
                className="kit-card flex h-full flex-col justify-between p-[1.375rem] lg:p-8 scroll-mt-28"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between font-mono text-[length:var(--text-label)] text-muted-foreground">
                    <span>{`[ ${pad(index + 1)} ]`}</span>
                    {item.price && (
                      <span className="text-accent font-semibold px-2.5 py-0.5 bg-accent/10 border border-accent/20 rounded">
                        {item.price}
                      </span>
                    )}
                  </div>

                  {withImages && (
                    <div className="relative isolate aspect-[16/10] w-full overflow-hidden bg-muted border border-border/40">
                      {item.imageSrc && (
                        <Media
                          src={item.imageSrc}
                          alt={item.imageAlt ?? ""}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 size-full object-cover brightness-90 contrast-[1.1]"
                        />
                      )}
                    </div>
                  )}

                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-balance text-[length:var(--text-h3)] font-light">{item.title}</h3>
                    {item.description && (
                      <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.description}</p>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border/50 flex flex-col gap-4">
                  {item.price && (
                    <div className="flex items-center justify-between font-mono text-[length:var(--text-small)]">
                      <span className="text-muted-foreground">Price</span>
                      <span className="font-semibold text-accent">{item.price}</span>
                    </div>
                  )}
                  <a
                    href={item.href || "#contact"}
                    onClick={(e) => {
                      if (onSelectService) {
                        e.preventDefault();
                        onSelectService(item.title);
                      }
                    }}
                    className="btn-primary w-full text-center inline-flex items-center justify-center"
                  >
                    {item.buttonText || item.linkText || linkText || "Book a service"}
                  </a>
                </div>
              </article>
            </DepthTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesTiltCards;
