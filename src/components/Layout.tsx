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
          brand="SPK Reception"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "About",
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
              name: "Results",
              href: "#results"
            },
            {
              name: "Installations",
              href: "#model"
            }
          ]}
          primaryButton={{
            text: "Get Proposal",
            href: "#contact"
          }}
        />
      </header>
      <main className="relative z-10 flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer className="relative z-10" data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="SPK Reception"
          note="Modern digital reception, premium concierge, and advanced front-desk management for modern office buildings."
          columns={[
            {
              title: "Solutions",
              links: [
                {
                  text: "Digital Check-In",
                  href: "#services"
                },
                {
                  text: "Work & Audit Results",
                  href: "#results"
                },
                {
                  text: "Concierge Staffing",
                  href: "#stars"
                },
                {
                  text: "Visitor Management",
                  href: "#services"
                },
                {
                  text: "Building Security",
                  href: "#services"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About SPK",
                  href: "#stars"
                },
                {
                  text: "Live Installations",
                  href: "#model"
                },
                {
                  text: "Client Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Get in Touch",
                  href: "#contact"
                },
                {
                  text: "Common Questions",
                  href: "#faq"
                },
                {
                  text: "hello@spkreception.com",
                  href: "mailto:hello@spkreception.com"
                }
              ]
            }
          ]}
          copyright="© 2026 SPK Reception. All rights reserved."
        />
      </footer>
    </div>
  );
}
