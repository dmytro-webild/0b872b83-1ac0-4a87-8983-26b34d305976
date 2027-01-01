import { Outlet } from "react-router-dom";
import NavbarPillCollapse from "@/components/navbars/NavbarPillCollapse";
import FooterCycleWordmark from "@/components/sections/footer/FooterCycleWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="soft" data-pattern="rails">
      <header data-webild-section="Header">
        <NavbarPillCollapse
          brand="Isaiah's team"
          avatarSrc="https://storage.googleapis.com/webild/users/user_3O5ggs2vDT8MN7HgNyejjBZqmZP/uploaded-1798774873039-i78fzryf.png"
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
              text: "isaiahstein.business@gmail.com",
              href: "mailto:isaiahstein.business@gmail.com"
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
              href: "https://www.instagram.com/theisaiahstein/"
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
