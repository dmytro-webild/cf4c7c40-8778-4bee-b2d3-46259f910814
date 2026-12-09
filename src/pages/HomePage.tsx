import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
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
          description="Erdinger Bau – Hochbau, Tiefbau und Renovierung aus Breitenbrunn. Mit eigenem Baumarkt und Mietpark alles aus einer Hand."
          primaryButton={{
            text: "Projekt anfragen",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/close-up-construction-site-excavator_1112-1209.jpg"
          imageAlt="excavator bucket dumping dirt"
          introDelay={1.7}
        />
      </div>

      <div id="about" data-webild-section="AboutIntroStatement" data-webild-section-id="AboutIntroStatement-1" data-section="about">
        <AboutIntroStatement
          label="Über uns"
          title="Als regionaler Baupartner in Breitenbrunn begleiten wir Ihr Bauvorhaben von der ersten Bodenplatte bis zum fertigen Dachstuhl zuverlässig aus einer Hand."
          button={{
            text: "Projekt anfragen",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/construction-site_74190-4467.jpg"
          imageAlt="Construction site"
        />
      </div>

      <div id="services" data-webild-section="ServicesIndustryTiles" data-webild-section-id="ServicesIndustryTiles-1" data-section="services">
        <ServicesIndustryTiles
          title="Solide Massivbauweise"
          linkText="Jetzt anfragen"
          items={[
            {
              title: "Familienhaus",
              description: "Schlüsselfertig oder als Rohbau für Ihr Zuhause.",
              facts: [
                "Individuelle Grundrissplanung",
                "Massivbau mit Ziegel oder Beton",
                "Höchste Energieeffizienz"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/view-building-construction_23-2147694739.jpg",
              imageAlt: "View of building under construction",
              href: "#contact"
            },
            {
              title: "Rohbau & Keller",
              description: "Fundierte Basis durch Keller- und Bodenplattenbau.",
              facts: [
                "Wasserdichte Weiße Wanne",
                "Präzise Bodenplatten",
                "Solide Mauerwerksarbeiten"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/construction-site_53876-23128.jpg",
              imageAlt: "Construction site",
              href: "#contact"
            },
            {
              title: "Stahlbetonbau",
              description: "Tragfähige Betonelemente und passgenauer Zimmermannsbau.",
              facts: [
                "Belastbare Stahlbetondecken",
                "Zimmererarbeiten Dachstuhl",
                "Passgenaue Ausführung"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/large-modern-warehouse-theme-blur-background_1385-1620.jpg",
              imageAlt: "blurred view of modern warehouse",
              href: "#contact"
            },
            {
              title: "Gewerbebau",
              description: "Funktionale Massivbauten für Handwerk und Gewerbe.",
              facts: [
                "Robuste Hallen und Lager",
                "Wirtschaftliche Bauweise",
                "Termingerechte Übergabe"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/brutalist-inspiration-architecture-background_23-2149162820.jpg",
              imageAlt: "Brutalist inspiration architecture background",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryProjectTrack" data-webild-section-id="GalleryProjectTrack-1" data-section="gallery" data-scene>
        <GalleryProjectTrack
          title="Baumarkt & Mietpark"
          hoverLabel="Mehr erfahren"
          button={{
            text: "Anfrage senden",
            href: "#contact"
          }}
          items={[
            {
              title: "Baustoffe für Profis",
              imageSrc: "https://img.b2bpic.net/free-photo/warehouse-building-indoor-light-bulb-concept_53876-31113.jpg",
              imageAlt: "Warehouse Building Indoor Light Bulb Concept",
              href: "#contact"
            },
            {
              title: "Baustoffe für Privat",
              imageSrc: "https://img.b2bpic.net/free-photo/minimalist-hallways-background_23-2149745332.jpg",
              imageAlt: "Minimalist hallways background",
              href: "#contact"
            },
            {
              title: "Mietgeräte & Maschinen",
              imageSrc: "https://img.b2bpic.net/free-photo/heavy-machinery-used-construction-industry-engineering_23-2151307779.jpg",
              imageAlt: "Heavy machinery used in construction industry and engineering",
              href: "#contact"
            },
            {
              title: "Werkzeuge & Ausrüstung",
              imageSrc: "https://img.b2bpic.net/free-photo/iron-steel-material-storage_1127-3261.jpg",
              imageAlt: "industrial warehouse storage racks",
              href: "#contact"
            },
            {
              title: "Holz & Dämmstoffe",
              imageSrc: "https://img.b2bpic.net/free-photo/stack-wooden-boards-pallet-ready-shipment-store-finished-goods-warehouse-woodworking-plant_166373-9096.jpg",
              imageAlt: "stack of wooden boards on a pallet ready for shipment to a store a finished goods warehouse a woodworking plant",
              href: "#contact"
            },
            {
              title: "Fachberatung vor Ort",
              imageSrc: "https://img.b2bpic.net/free-photo/drafting-supplies-around-tablet_23-2147831917.jpg",
              imageAlt: "Drafting supplies around tablet",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="ansprechpartner" data-webild-section="ContactPersonSection" data-webild-section-id="ContactPersonSection-1" data-section="ansprechpartner" data-scene>
        <ContactPersonSection
          label="Ihr Ansprechpartner"
          name="Holger Erdinger"
          role="Geschäftsführer"
          phone="08263 960265"
          button={{
            text: "Projekt anfragen",
            href: "#contact"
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
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-shot-yellow-grey-fragments-modern-bridge_181624-17554.jpg",
              imageAlt: "Closeup shot of the yellow and grey fragments of a modern bridge"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/heavy-machinery-used-construction-industry-engineering_23-2151307779.jpg",
              imageAlt: "Baumaschinen und Fuhrpark"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/iron-steel-material-storage_1127-3261.jpg",
              imageAlt: "Baustofflager und Ausrüstung"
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
