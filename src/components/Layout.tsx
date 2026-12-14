import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      {/* Full-page transparent background image */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
        aria-hidden="true"
      >
        <img
          src="https://storage.googleapis.com/webild/users/user_3LP18bpb5AeskEeD7qvFHlexl7S/uploaded-1796947907561-abprkzc0.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-20 filter contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
      </div>

      <header className="relative z-10" data-webild-section="Header">
        <NavbarDrift
          brand="SPK Receptionist"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Why SPK",
              href: "#stars"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Portfolio",
              href: "#portfolio"
            },
            {
              name: "Reports",
              href: "#reports"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Book a service",
            href: "#contact"
          }}
        />
      </header>
      <main className="relative z-10 flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer className="relative z-10" data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="SPK Receptionist"
          note="24/7 AI receptionist and fast, high-converting websites for local service businesses."
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "AI Receptionist",
                  href: "#services"
                },
                {
                  text: "Website Build",
                  href: "#services"
                },
                {
                  text: "Recent Work",
                  href: "#portfolio"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "Why SPK",
                  href: "#stars"
                },
                {
                  text: "Recent Work",
                  href: "#portfolio"
                },
                {
                  text: "Pricing",
                  href: "#pricing"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Call +1 (929) 833-8835",
                  href: "tel:+19298338835"
                },
                {
                  text: "Book a service",
                  href: "#contact"
                },
                {
                  text: "pkleadgen@spkleadgen.com",
                  href: "mailto:pkleadgen@spkleadgen.com"
                }
              ]
            }
          ]}
          copyright="© 2026 SPK Receptionist"
        />
      </footer>
    </div>
  );
}
