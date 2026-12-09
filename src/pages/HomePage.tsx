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
          imageSrc="https://img.b2bpic.net/free-photo/view-modern-construction-site_23-2151317235.jpg"
          imageAlt="View of modern construction site"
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
          imageSrc="https://img.b2bpic.net/free-photo/building-construction-worker-site-with-architect_23-2149124291.jpg"
          imageAlt="Building and construction worker on the site with architect"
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
              imageSrc: "https://img.b2bpic.net/free-photo/photo-wall-texture-pattern_58702-15165.jpg",
              imageAlt: "Photo of wall texture pattern",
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
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-prison-bars_1122-625.jpg",
              imageAlt: "Close-up of prison bars",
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
              imageSrc: "https://img.b2bpic.net/free-photo/industrial-park-factory-building-warehouse_1417-1936.jpg",
              imageAlt: "Industrial Park, factory building, warehouse",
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
              imageSrc: "https://img.b2bpic.net/free-photo/different-people-taking-care-warehouse-logistics_23-2149128295.jpg",
              imageAlt: "Different people taking care of warehouse logistics",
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
              imageSrc: "https://img.b2bpic.net/free-photo/construction-site-sunset-crane-lifting-container_23-2152021812.jpg",
              imageAlt: "Construction site at sunset: crane lifting a container",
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
              imageSrc: "https://img.b2bpic.net/free-photo/carpenter-works-with-tree_1157-18910.jpg?_wi=1",
              imageAlt: "The carpenter works with a tree",
              href: "#contact"
            },
            {
              title: "Werkzeuge & Ausrüstung",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-shaking-hands-indoors_23-2148920607.jpg?_wi=1",
              imageAlt: "Medium shot man shaking hands indoors",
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
              imageSrc: "https://img.b2bpic.net/free-photo/carpenter-works-with-tree_1157-18910.jpg?_wi=2",
              imageAlt: "The carpenter works with a tree"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-man-shaking-hands-indoors_23-2148920607.jpg?_wi=2",
              imageAlt: "Medium shot man shaking hands indoors"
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
