import { Outlet } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="Baugeschäft Erdinger GmbH"
          navItems={[
            {
              name: "Start",
              href: "#hero"
            },
            {
              name: "Hochbau",
              href: "#services"
            },
            {
              name: "Renovierung",
              href: "#services"
            },
            {
              name: "Baumarkt & Mietpark",
              href: "#gallery"
            },
            {
              name: "Ansprechpartner",
              href: "#ansprechpartner"
            },
            {
              name: "Kontakt",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Projekt anfragen",
            href: "#contact"
          }}
          introDelay={1.7}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterLimeWordmark
          description="Planen Sie ein Bauprojekt im Unterallgäu? Rufen Sie uns direkt an oder besuchen Sie unseren Baumarkt und Mietpark in Breitenbrunn."
          primaryButton={{
            text: "Jetzt anrufen: 08263 960265",
            href: "tel:08263 960265"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Startseite",
                  href: "#hero"
                },
                {
                  text: "Über uns",
                  href: "#about"
                },
                {
                  text: "Hoch- & Tiefbau",
                  href: "#services"
                },
                {
                  text: "Baumarkt & Mietpark",
                  href: "#gallery"
                },
                {
                  text: "Ansprechpartner",
                  href: "#ansprechpartner"
                },
                {
                  text: "Kontakt",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Informationen",
              links: [
                {
                  text: "Instagram",
                  href: "https://www.instagram.com/erdingerbau/"
                },
                {
                  text: "Impressum",
                  href: "#contact"
                },
                {
                  text: "Datenschutz",
                  href: "#contact"
                }
              ]
            }
          ]}
          wordmark="BAUGESCHÄFT ERDINGER GMBH"
          city="Breitenbrunn"
          timeZone="Europe/Berlin"
          copyright="© 2026 Baugeschäft Erdinger GmbH"
        />
      </footer>
    </div>
  );
}
