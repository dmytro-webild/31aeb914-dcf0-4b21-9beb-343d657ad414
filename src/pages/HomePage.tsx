import HeroDrift from "@/components/sections/hero/HeroDrift";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import PortfolioGrid from "@/components/sections/portfolio/PortfolioGrid";
import WorkResultsSlider from "@/components/sections/results/WorkResultsSlider";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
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
        brand="SPK Reception"
        label="Initializing digital reception"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Your front desk, fully modernised"
          description="Digital visitor check-in, trained on-site concierge teams, and integrated building security for corporate offices."
          tags={[
            "Digital Check-In",
            "Concierge Staff",
            "Building Security"
          ]}
          primaryButton={{
            text: "See services",
            href: "#services"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="Smart Front Desk"
          title="We combine seamless digital check-in with high-touch human hospitality."
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Services"
          title="Complete front-desk management"
          items={[
            {
              title: "Digital check-in",
              description: "Instant host notifications, badge printing, and NDA signing on tablet kiosks.",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-video-conferening_23-2148738280.jpg",
              imageAlt: "Businessman video conferening",
              href: "#contact"
            },
            {
              title: "Concierge staff",
              description: "Trained front-desk professionals who manage arrivals, mail, and guest logistics.",
              imageSrc: "https://img.b2bpic.net/free-photo/receptionist-welcoming-tourists_482257-79681.jpg",
              imageAlt: "Receptionist welcoming tourists",
              href: "#contact"
            },
            {
              title: "Access control",
              description: "Real-time badge issuance, security logs, and turnstile integrations for buildings.",
              imageSrc: "https://img.b2bpic.net/free-photo/entrance-meeting-room_1137-7.jpg",
              imageAlt: "Entrance to the meeting room",
              href: "#contact"
            },
            {
              title: "Building flow",
              description: "Unified desk management software connected directly to your existing calendar systems.",
              imageSrc: "https://img.b2bpic.net/free-photo/blurred-hotel-reception_1203-1128.jpg",
              imageAlt: "Blurred hotel reception",
              href: "#contact"
            }
          ]}
          linkText="Learn more"
        />
      </div>

      <div id="portfolio" data-webild-section="PortfolioGrid" data-webild-section-id="PortfolioGrid-1" data-section="portfolio">
        <PortfolioGrid />
      </div>

      <div id="results" data-webild-section="WorkResultsSlider" data-webild-section-id="WorkResultsSlider-1" data-section="results">
        <WorkResultsSlider />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="Designed for modern spaces"
          description="Explore interactive 3D lobby setups and digital reception kiosks deployed across corporate towers."
          note="Installed in 500+ commercial buildings."
          hint="Explore 3D model"
          touchHint="Swipe to rotate"
          primaryButton={{
            text: "Request proposal",
            href: "#contact"
          }}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Reviews"
          title="What operations leaders say"
          items={[
            {
              quote: "SPK streamlined our guest arrivals completely. Modernized our lobby image instantly.",
              name: "Megan Bennett",
              role: "VP of Operations",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-brunette-girl-posing-with-coat_23-2148135968.jpg",
              imageAlt: "Smiling brunette girl posing with coat"
            },
            {
              quote: "The combination of trained staff and fast digital kiosks solved our peak morning lines.",
              name: "Kevin Turner",
              role: "Head of Facilities",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-smiling-looking-camera_23-2148112827.jpg",
              imageAlt: "Businessman smiling and looking at camera "
            },
            {
              quote: "Our tenants love the instant host alerts and smooth turnstile access.",
              name: "Rachel Coleman",
              role: "Building Director",
              imageSrc: "https://img.b2bpic.net/free-photo/fashion-young-girl-sitting-cafe_1157-20844.jpg",
              imageAlt: "Fashion young girl sitting in a cafe"
            },
            {
              quote: "Reliable hardware, quick visitor badge printing, and great concierge staff.",
              name: "Owen Brooks",
              role: "Workplace Lead",
              imageSrc: "https://img.b2bpic.net/free-photo/business-man-working-office_23-2148179111.jpg",
              imageAlt: "Business man working in a office"
            },
            {
              quote: "Real-time monitoring and NDA compliance give us complete peace of mind.",
              name: "Hannah Henderson",
              role: "Security Operations Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/business-woman-glasses-sitting-couch_23-2148095705.jpg",
              imageAlt: "Business woman in glasses sitting on couch "
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Before you get started"
          items={[
            {
              title: "What areas do you serve?",
              description: "We provide hardware, software, and on-site staff across all major metropolitan commercial districts."
            },
            {
              title: "Is safety monitoring included?",
              description: "Yes. Our systems include real-time visitor tracking, badge creation, and integration with building turnstiles."
            },
            {
              title: "Can we request a custom site plan?",
              description: "Yes. Share your floor layout and estimated visitor volume, and we will prepare a tailored proposal."
            },
            {
              title: "How quickly can systems be installed?",
              description: "Standard digital kiosks and software setup usually take under two weeks following an initial site review."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Request a proposal."
          namePlaceholder="Full name"
          emailPlaceholder="Work email"
          buttonText="Contact SPK"
          successText="Thank you. We will send your custom proposal shortly."
          errorText="Please enter a valid work email address."
          sendingText="Sending..."
          sendErrorText="Sending failed, please try again."
        />
      </div>
    </>
  );
}
