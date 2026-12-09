import HeroColumnGrid from "@/components/sections/hero/HeroColumnGrid";
import AboutIntroStatement from "@/components/sections/about/AboutIntroStatement";
import ServicesIndustryTiles from "@/components/sections/features/ServicesIndustryTiles";
import GalleryProjectTrack from "@/components/sections/gallery/GalleryProjectTrack";
import TeamLeadersBand from "@/components/sections/team/TeamLeadersBand";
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
              imageSrc: "https://img.b2bpic.net/free-photo/woman-standing-working-laptop-workers-warehouse_259150-56902.jpg",
              imageAlt: "Woman standing working on laptop and workers in warehouse",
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
              imageSrc: "https://img.b2bpic.net/free-photo/carpentry-concept-with-man-working-with-saw_23-2147773340.jpg",
              imageAlt: "Carpentry concept with man working with saw",
              href: "#contact"
            },
            {
              title: "Fachberatung vor Ort",
              imageSrc: "https://img.b2bpic.net/free-photo/coworkers-office-with-architecture-plans-computer_329181-12372.jpg",
              imageAlt: "Coworkers at office with architecture plans and a computer",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="team" data-webild-section="TeamLeadersBand" data-webild-section-id="TeamLeadersBand-1" data-section="team" data-scene>
        <TeamLeadersBand
          title="Arbeiten bei Erdinger Bau"
          button={{
            text: "Jetzt bewerben",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/civil-engineer-construction-worker-manager-holding-digital-tablet-blueprints-talking-planing-about-construction-site-cooperation-teamwork-concept_640221-298.jpg"
          imageAlt="Civil engineer and construction worker manager holding digital tablet and blueprints talking and planing about construction site Cooperation teamwork concept"
          items={[
            {
              title: "Holger Erdinger",
              description: "Inhaber & Leitung",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-happy-man-with-helmet-outdoors_23-2148269262.jpg",
              imageAlt: "Medium shot happy man with helmet outdoors"
            },
            {
              title: "Felix Wagner",
              description: "Maurermeister",
              imageSrc: "https://img.b2bpic.net/free-photo/carpenter-worker-creating-home-decoration-from-wood-his-workshop_23-2148640323.jpg",
              imageAlt: "Carpenter worker creating home decoration from wood in his workshop"
            },
            {
              title: "Anna Neumann",
              description: "Bauleiterin",
              imageSrc: "https://img.b2bpic.net/free-photo/let-s-this-job-young-housewife-decided-glue-wallpaper-her-new-house-room_146671-15991.jpg",
              imageAlt: "Let's do this job. Young housewife decided to glue wallpaper in her new house in the room"
            },
            {
              title: "Tobias Richter",
              description: "Facharbeiter Bau",
              imageSrc: "https://img.b2bpic.net/free-photo/worker-construction-site_23-2148784067.jpg",
              imageAlt: "Worker on a construction site"
            },
            {
              title: "Lisa Weber",
              description: "Beratung Baumarkt",
              imageSrc: "https://img.b2bpic.net/free-photo/employee-listening-music-warehouse_482257-75314.jpg",
              imageAlt: "Employee listening music in warehouse"
            },
            {
              title: "Lukas Schmidt",
              description: "Maurer Hochbau",
              imageSrc: "https://img.b2bpic.net/free-photo/laughing-young-male-builder-wearing-uniform-with-gloves-holding-bricks-around-head_141793-123130.jpg",
              imageAlt: "Laughing young male builder wearing uniform with gloves holding bricks around head "
            },
            {
              title: "Katharina Hoffmann",
              description: "Verwaltung",
              imageSrc: "https://img.b2bpic.net/free-photo/young-female-entrepreneur-cafe-manager-standing-with-tablet-showing-approval-recommending-restau_1258-137920.jpg",
              imageAlt: "Young female entrepreneur cafe manager standing with tablet and showing approval recommending restau"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactColumnWindow" data-webild-section-id="ContactColumnWindow-1" data-section="contact">
        <ContactColumnWindow
          title="Projekt anfragen"
          submitText="Anfrage senden"
          successText="Danke! Wir melden uns schnellstmöglich."
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/old-man-with-helmet-plans_1187-3334.jpg",
              imageAlt: "Old man with helmet and plans"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/low-angle-smiley-people-looking-each-other_23-2148269330.jpg",
              imageAlt: "Low angle smiley people looking at each other"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-experienced-carpenter-his-younger-employee_329181-15602.jpg",
              imageAlt: "Close up on experienced carpenter and his younger employee"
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
