import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavbarBoxLinks from "@/components/navbars/NavbarBoxLinks";
import FooterLimeWordmark from "@/components/sections/footer/FooterLimeWordmark";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarBoxLinks
          brand="Baugeschäft Erdinger GmbH"
          navItems={[
            { name: "Start", href: "/" },
            { name: "Hochbau", href: "/hochbau" },
            { name: "Tiefbau", href: "/tiefbau" },
            { name: "Renovierung", href: "/renovierung-umbau" },
            { name: "Baumarkt & Mietpark", href: "/baumarkt-mietpark" },
            { name: "Karriere", href: "/karriere" },
            { name: "Kontakt", href: "/kontakt" }
          ]}
          primaryButton={{
            text: "Projekt anfragen",
            href: "/kontakt"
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
            href: "tel:+498263960265"
          }}
          columns={[
            {
              title: "Navigation",
              links: [
                { text: "Startseite", href: "/" },
                { text: "Hochbau", href: "/hochbau" },
                { text: "Tiefbau", href: "/tiefbau" },
                { text: "Renovierung & Umbau", href: "/renovierung-umbau" },
                { text: "Baumarkt & Mietpark", href: "/baumarkt-mietpark" },
                { text: "Karriere", href: "/karriere" },
                { text: "Kontakt", href: "/kontakt" }
              ]
            },
            {
              title: "Informationen",
              links: [
                { text: "Mo–Do 7:30–17:30, Fr 7:30–12:00", href: "/baumarkt-mietpark" },
                { text: "Impressum", href: "/impressum" },
                { text: "Datenschutz", href: "/datenschutz" },
                { text: "Instagram", href: "https://www.instagram.com/erdingerbau/" }
              ]
            }
          ]}
          wordmark="BAUGESCHÄFT ERDINGER GMBH"
          city="Breitenbrunn"
          timeZone="Europe/Berlin"
          copyright="© 2026 Baugeschäft Erdinger GmbH"
        />
      </footer>

      {/* Fixierter Mobile Anrufen Button */}
      <div className="fixed bottom-4 left-4 right-4 z-50 lg:hidden">
        <a
          href="tel:+498263960265"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 px-6 text-[length:var(--text-body)] font-medium text-primary-foreground shadow-lg active:scale-95 transition-transform"
        >
          <svg className="size-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span>Anrufen</span>
        </a>
      </div>
    </div>
  );
}
