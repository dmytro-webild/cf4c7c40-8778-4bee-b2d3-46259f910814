import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import TestimonialsSection from "@/components/sections/testimonials/TestimonialsSection";
import ContactPersonSection from "@/components/sections/team/ContactPersonSection";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import LoaderHairlineColumns from "@/components/loaders/LoaderHairlineColumns";

export default function HomePage() {
  return (
    <>
      <LoaderHairlineColumns
        brand="Baugeschäft Erdinger GmbH"
      />

      <div id="hero" data-webild-section="HeroColumnGrid" data-webild-section-id="HeroColumnGrid-1" data-section="hero" data-scene>
        <HeroColumnGrid
          title="Ihr Partner fürs Bauen im Unterallgäu"
          description="Baugeschäft Erdinger GmbH – Hochbau, Tiefbau und Renovierung aus Breitenbrunn. Mit eigenem Baumarkt und Mietpark alles aus einer Hand."
          primaryButton={{
            text: "Projekt anfragen",
            href: "/kontakt"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301172-izuk5y07.png?_wi=1"
          imageAlt="Fertiggestellter Rohbau eines Einfamilienhauses von Baugeschäft Erdinger GmbH in Breitenbrunn"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Über uns"
          title="Als regionaler Baupartner in Breitenbrunn begleiten wir Ihr Bauvorhaben von der ersten Bodenplatte bis zum fertigen Dachstuhl zuverlässig aus einer Hand."
          button={{
            text: "Projekt anfragen",
            href: "/kontakt"
          }}
          imageSrc="https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301169-kld0a56u.png?_wi=1"
          imageAlt="Rohbau-Baustelle mit Ziegelmauerwerk und Massivbauarbeiten von Baugeschäft Erdinger GmbH"
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Solide Massivbauweise"
          linkText="Mehr erfahren"
          items={[
            {
              title: "Familienhaus",
              description: "Schlüsselfertig oder als Rohbau für Ihr Zuhause.",
              facts: [
                "Individuelle Grundrissplanung",
                "Massivbau mit Ziegel oder Beton",
                "Höchste Energieeffizienz"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301172-izuk5y07.png?_wi=2",
              imageAlt: "Einfamilienhaus Rohbau Massivbauweise",
              href: "/hochbau"
            },
            {
              title: "Rohbau & Keller",
              description: "Fundierte Basis durch Keller- und Bodenplattenbau.",
              facts: [
                "Wasserdichte Weiße Wanne",
                "Präzise Bodenplatten",
                "Solide Mauerwerksarbeiten"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301169-kld0a56u.png?_wi=2",
              imageAlt: "Ziegelmauerwerk und Fundamentarbeiten",
              href: "/hochbau"
            },
            {
              title: "Renovierung & Umbau",
              description: "Fachgerechte Modernisierung und hochwertiger Innenausbau.",
              facts: [
                "Hochwertiger Innenausbau",
                "Treppenbau und Raumgestaltung",
                "Wertsteigerung Ihrer Immobilie"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301166-9yefr7tt.png?_wi=1",
              imageAlt: "Hochwertiger Innenausbau und Treppenbau",
              href: "/renovierung-umbau"
            },
            {
              title: "Baumarkt & Fuhrpark",
              description: "Eigener LKW-Fuhrpark, Baustoffhandel und Mietgeräte.",
              facts: [
                "Schnelle Baustofflieferung",
                "Eigener LKW & Kran-Fuhrpark",
                "Mietpark für Profis & Privat"
              ],
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301167-ro2qjkjs.png?_wi=1",
              imageAlt: "Baugeschäft Erdinger GmbH LKW und Baustoff-Fuhrpark",
              href: "/baumarkt-mietpark"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Unsere Eindrücke & Fuhrpark"
          hoverLabel="Mehr erfahren"
          button={{
            text: "Anfrage senden",
            href: "/kontakt"
          }}
          items={[
            {
              title: "Einfamilienhaus Rohbau",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301172-izuk5y07.png?_wi=3",
              imageAlt: "Fertiggestellter Rohbau von Baugeschäft Erdinger GmbH in Breitenbrunn",
              href: "/hochbau"
            },
            {
              title: "Eigener Fuhrpark & LKW",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301167-ro2qjkjs.png?_wi=2",
              imageAlt: "MAN LKW von Baugeschäft Erdinger GmbH mit Kran und Hänger",
              href: "/baumarkt-mietpark"
            },
            {
              title: "Massivbau & Mauerwerk",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301169-kld0a56u.png?_wi=3",
              imageAlt: "Rohbauarbeiten und Ziegelmauerwerk auf der Baustelle",
              href: "/hochbau"
            },
            {
              title: "Innenausbau & Treppenbau",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301166-9yefr7tt.png?_wi=2",
              imageAlt: "Wohnbereich mit moderner Holztreppe und Kamin",
              href: "/renovierung-umbau"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialsSection" data-webild-section-id="TestimonialsSection-1" data-section="testimonials">
        <TestimonialsSection
          label="Kundenstimmen"
          title="Das sagen unsere Bauherren"
          googleRatingText="5,0 von 5 Sternen bei Google (5 Bewertungen)"
          button={{
            text: "Bewerten Sie uns bei Google",
            href: "https://search.google.com/local/writereview?placeid=ChIJq9lpEp34m0cRFbatXiaeQfw",
            target: "_blank",
            rel: "noopener noreferrer",
          }}
        />
      </div>

      {/* Karriereteaser */}
      <div id="karriere-teaser" data-webild-section="CareerTeaser" data-section="career-teaser" className="bg-background py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <div className="kit-card relative overflow-hidden rounded-[var(--radius-card)] p-[clamp(2rem,4vw,4rem)] border border-border/60">
            <div className="flex flex-col gap-4 max-w-2xl">
              <div className="origin-left bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground self-start">
                <p className="whitespace-nowrap [font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                  Karriere
                </p>
              </div>
              <h2 className="text-[length:var(--text-h2)] font-medium leading-tight [font-family:var(--font-heading)] text-foreground">
                Wir suchen Verstärkung
              </h2>
              <p className="text-[length:var(--text-body-lg)] text-muted-foreground [font-family:var(--font-body)]">
                Werden Sie Teil unseres Teams bei Baugeschäft Erdinger GmbH in Breitenbrunn. Entdecken Sie unsere spannenden Karrieremöglichkeiten für Maurer, Baufacharbeiter und Auszubildende.
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                <a href="/karriere" className="btn-primary">
                  <span className="btn-label">Stellenangebote ansehen</span>
                </a>
                <a href="tel:+498263960265" className="btn-secondary">
                  <span className="btn-label">Einfach anrufen</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="ansprechpartner" data-webild-section="ContactPersonSection" data-webild-section-id="ContactPersonSection-1" data-section="ansprechpartner" data-scene>
        <ContactPersonSection
          label="Ihr Ansprechpartner"
          name="Holger Erdinger"
          role="Geschäftsführer"
          phone="08263 960265"
          button={{
            text: "Projekt anfragen",
            href: "/kontakt"
          }}
          placeholderText="[TEAMFOTO FOLGT]"
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Projekt anfragen"
          submitText="Anfrage senden"
          successText="Danke! Wir melden uns schnellstmöglich."
          images={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301167-ro2qjkjs.png?_wi=3",
              imageAlt: "MAN LKW von Baugeschäft Erdinger GmbH"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301172-izuk5y07.png?_wi=4",
              imageAlt: "Rohbau Einfamilienhaus in Breitenbrunn"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301169-kld0a56u.png?_wi=4",
              imageAlt: "Rohbaustelle Massivbau Baugeschäft Erdinger GmbH"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301166-9yefr7tt.png?_wi=3",
              imageAlt: "Moderner Innenausbau und Holztreppe"
            }
          ]}
          sendingText="Wird gesendet..."
          errorText="Bitte erneut versuchen."
          labels={{
            name: "Name",
            company: "Telefonnummer",
            email: "E-Mail (optional)",
            message: "Ihre Nachricht"
          }}
        />
      </div>
    </>
  );
}
