import { useState } from "react";
import HeroDrift from "@/components/sections/hero/HeroDrift";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import PortfolioGrid from "@/components/sections/portfolio/PortfolioGrid";
import SampleRevenueReports from "@/components/sections/reports/SampleRevenueReports";
import PricingCards from "@/components/sections/pricing/PricingCards";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";

export default function HomePage() {
  const [selectedService, setSelectedService] = useState<string>("AI Receptionist");

  const handleSelectService = (service: string) => {
    setSelectedService(service);
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <ParticleDriftStage
        variant="signal"
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="More calls. Every one answered."
          description="We build websites that get your phone ringing, and an AI receptionist that answers every call 24/7 and books the job."
          tags={[
            "Website builds",
            "AI receptionist",
            "24/7 answering"
          ]}
          primaryButton={{
            text: "Book a service",
            href: "#contact"
          }}
          secondaryButton={{
            text: "See services",
            href: "#services"
          }}
          introDelay={0}
          onSelectService={handleSelectService}
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="WHY SPK"
          title="Every missed call is a job going to your competitor. SPK Receptionist picks up every time, day or night."
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Services"
          title="Built for local service businesses"
          items={[
            {
              id: "service-ai-receptionist",
              title: "AI Receptionist",
              description: "Answers every call 24/7, books jobs into your calendar, handles common questions, and texts you a summary after every call.",
              price: "$400/month",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-bearded-male-blue-jacket-using-smartphone-table-cafe_613910-8826.jpg?_wi=2",
              imageAlt: "Stylish bearded male in a blue jacket using smartphone at the table in a cafe.",
              href: "#contact",
              buttonText: "Book AI Receptionist"
            },
            {
              id: "service-website-build",
              title: "Website Build",
              description: "A fast, modern website built for your business, designed to turn visitors into calls and booked jobs.",
              price: "$600 one-time or $400/month",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-using-cellphone-laptop-desk_23-2147854268.jpg?_wi=2",
              imageAlt: "Woman using cellphone over the laptop on the desk",
              href: "#contact",
              buttonText: "Book Website Build"
            }
          ]}
          linkText="Book a service"
          onSelectService={handleSelectService}
        />
      </div>

      <div id="portfolio" data-webild-section="PortfolioGrid" data-webild-section-id="PortfolioGrid-1" data-section="portfolio">
        <PortfolioGrid />
      </div>

      <div id="reports" data-webild-section="SampleRevenueReports" data-webild-section-id="SampleRevenueReports-1" data-section="reports">
        <SampleRevenueReports onSelectService={handleSelectService} />
      </div>

      <div id="pricing" data-webild-section="PricingCards" data-webild-section-id="PricingCards-1" data-section="pricing">
        <PricingCards onSelectService={handleSelectService} />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Frequently Asked Questions"
          items={[
            {
              title: "Will callers know it's AI?",
              description: "It sounds natural and friendly. Most callers just get their answer and book."
            },
            {
              title: "What happens with urgent calls?",
              description: "It can forward urgent calls straight to your phone."
            },
            {
              title: "How long does setup take?",
              description: "Usually a few days after booking your service."
            },
            {
              title: "How much does it cost?",
              description: "AI Receptionist is $400/month. Websites are $600 one-time or $400/month."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Book your service"
          subtext="Tell us about your business and we'll get you set up."
          phone="+1 (929) 833-8835"
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          buttonText="Book now"
          successText="Thank you! Your booking request has been received. We'll get back to you shortly."
          errorText="Please fill out all required fields with a valid email."
          sendingText="Booking..."
          sendErrorText="Sending failed, please try again."
        />
      </div>
    </>
  );
}
