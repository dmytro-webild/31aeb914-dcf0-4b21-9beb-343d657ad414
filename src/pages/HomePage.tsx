import HeroDrift from "@/components/sections/hero/HeroDrift";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import PortfolioGrid from "@/components/sections/portfolio/PortfolioGrid";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="signal"
      />

      <LoaderParticleCount
        brand="SPK Receptionist"
        label="Initializing AI reception"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Never miss another call."
          description="SPK Receptionist answers every call 24/7, books the job, and texts you the details, so missed calls stop costing you work."
          tags={[
            "AI receptionist",
            "Websites",
            "24/7 answering"
          ]}
          primaryButton={{
            text: "Book a free demo",
            href: "#contact"
          }}
          introDelay={1.4}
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
              title: "AI Receptionist",
              description: "Answers every call 24/7, sounds natural, and books jobs straight into your calendar.",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-bearded-male-blue-jacket-using-smartphone-table-cafe_613910-8826.jpg",
              imageAlt: "Stylish bearded male in a blue jacket using smartphone at the table in a cafe.",
              href: "#contact"
            },
            {
              title: "Instant Text Summaries",
              description: "Get a text after every call with the caller's name, number and what they need.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-hands-typing-scrolling-smartphone-while-sitting_1308-188247.jpg",
              imageAlt: "Close Up of Hands Typing and Scrolling on a Smartphone While Sitting",
              href: "#contact"
            },
            {
              title: "Websites That Book Jobs",
              description: "A fast, modern website for your trade, built to get the phone ringing.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-using-cellphone-laptop-desk_23-2147854268.jpg",
              imageAlt: "Woman using cellphone over the laptop on the desk",
              href: "#contact"
            }
          ]}
          linkText="Book a free demo"
        />
      </div>

      <div id="portfolio" data-webild-section="PortfolioGrid" data-webild-section-id="PortfolioGrid-1" data-section="portfolio">
        <PortfolioGrid />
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
              description: "Usually a few days after our first call."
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
          title="Book a free demo"
          phone="+1 (929) 833-8835"
          namePlaceholder="Full name"
          emailPlaceholder="Work email"
          buttonText="Book a free demo"
          successText="Thank you. We will get in touch shortly."
          errorText="Please enter a valid email address."
          sendingText="Sending..."
          sendErrorText="Sending failed, please try again."
        />
      </div>
    </>
  );
}
