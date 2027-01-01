import { Outlet } from "react-router-dom";
import NavbarPillCollapse from "@/components/navbars/NavbarPillCollapse";
import FooterCycleWordmark from "@/components/sections/footer/FooterCycleWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="soft" data-pattern="rails">
      <header data-webild-section="Header">
        <NavbarPillCollapse
          brand="Isaiah's team"
          avatarSrc="https://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-thinking-about-business-while-holding-hand-chin-isolated-dark-background_613910-6615.jpg"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Support",
              href: "#services"
            },
            {
              name: "Stories",
              href: "#testimonial-quote-grid-1"
            },
            {
              name: "FAQ",
              href: "#contact"
            }
          ]}
          cta={{
            text: "Join the Team",
            href: "#contact-visit-calling-card"
          }}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/0b872b83-1ac0-4a87-8983-26b34d305976-1798773106419.png"
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="soft" data-pattern="rails">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterCycleWordmark
          brand="Isaiah's team"
          titleLead="Built on"
          cycleWords={[
            "faith",
            "family",
            "finance"
          ]}
          titleQuiet="for lasting impact."
          contacts={[
            {
              label: "Email",
              text: "Email us",
              href: "#contact"
            },
            {
              label: "Inquiries",
              text: "Send an inquiry",
              href: "#contact-visit-calling-card"
            }
          ]}
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "Calendly",
              href: "https://calendly.com/isaiahstein-business/30min"
            }
          ]}
          links={[
            {
              text: "About us",
              href: "#about"
            },
            {
              text: "Support",
              href: "#services"
            },
            {
              text: "Stories",
              href: "#testimonial-quote-grid-1"
            },
            {
              text: "FAQ",
              href: "#contact"
            },
            {
              text: "Join the team",
              href: "#contact-visit-calling-card"
            },
            {
              text: "Privacy policy",
              href: "#"
            }
          ]}
          copyright="© 2027 Isaiah's team"
          socialsLabel="Connect"
          menuTitle="Menu"
          logoSrc="https://storage.googleapis.com/webild/generated/logos/0b872b83-1ac0-4a87-8983-26b34d305976-1798773106419.png"
        />
      </footer>
    </div>
  );
}
