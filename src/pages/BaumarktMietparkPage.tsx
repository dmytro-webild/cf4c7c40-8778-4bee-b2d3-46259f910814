import { motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { useKitMotion } from "@/components/kit/kitMotion";

const wipe = [0.65, 0, 0.35, 1] as const;

export default function BaumarktMietparkPage() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <div className="pt-24 pb-[var(--section-space)] bg-background text-foreground">
      <div className="mx-auto w-[var(--container)]">
        <div className="max-w-3xl mb-12 flex flex-col gap-4">
          <motion.div
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: kit.fast, ease: wipe }}
            className="origin-left bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground self-start"
          >
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: kit.fast, delay: kit.fast }}
              className="whitespace-nowrap [font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]"
            >
              Standort & Service
            </motion.p>
          </motion.div>

          <MaskedLineReveal
            tag="h1"
            text="Baumarkt & Mietpark"
            duration={kit.base}
            ease={kit.ease}
            className="text-balance text-[length:var(--text-h1)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground"
          />

          <p className="text-[length:var(--text-body-lg)] text-muted-foreground [font-family:var(--font-body)]">
            In unserem Baumarkt und Mietpark in Breitenbrunn erhalten Profis und Heimwerker Qualitätsbaustoffe, Fachberatung sowie leistungsstarke Mietgeräte für jedes Bauvorhaben.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[var(--gap)] mb-12">
          {/* Sortiment */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.05 }}
            className="kit-card rounded-[var(--radius-card)] border border-border/60 p-[clamp(1.25rem,2vw,1.75rem)] flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 w-full mb-6 overflow-hidden rounded-[var(--radius-image)] border border-border/40">
                <Media
                  src="https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301167-ro2qjkjs.png?_wi=1"
                  alt="Baumarkt und Baustofflager Baugeschäft Erdinger GmbH"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block mb-1">Baustoffhandel</span>
              <h2 className="text-[length:var(--text-h3)] font-medium mb-3 [font-family:var(--font-heading)] text-foreground">Baumarkt Sortiment</h2>
              <div className="my-4 p-4 bg-background/80 rounded border border-border/50 [font-family:var(--font-label)] text-[length:var(--text-body)] text-foreground">
                [SORTIMENT]
              </div>
              <p className="text-[length:var(--text-body)] text-muted-foreground mb-6 [font-family:var(--font-body)]">
                Alles für Rohbau, Ausbau, Garten- und Landschaftsbau direkt vor Ort in Breitenbrunn zum Mitnehmen oder liefern lassen.
              </p>
            </div>
            <div className="pt-2">
              <HydraArrowPill text="Baustoffe anfragen" href="/kontakt" tone="deep" />
            </div>
          </motion.div>

          {/* Mietgeräte */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
            className="kit-card rounded-[var(--radius-card)] border border-border/60 p-[clamp(1.25rem,2vw,1.75rem)] flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 w-full mb-6 overflow-hidden rounded-[var(--radius-image)] border border-border/40">
                <Media
                  src="https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301167-ro2qjkjs.png?_wi=2"
                  alt="Mietpark und Fuhrpark Baugeschäft Erdinger GmbH"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block mb-1">Mietpark</span>
              <h2 className="text-[length:var(--text-h3)] font-medium mb-3 [font-family:var(--font-heading)] text-foreground">Mietgeräte</h2>
              <div className="my-4 p-4 bg-background/80 rounded border border-border/50 [font-family:var(--font-label)] text-[length:var(--text-body)] text-foreground">
                [MIETGERÄTE]
              </div>
              <p className="text-[length:var(--text-body)] text-muted-foreground mb-6 [font-family:var(--font-body)]">
                Moderne Maschinen und Spezialwerkzeuge stunden- oder tageweise mieten.
              </p>
            </div>
            <div className="pt-2">
              <a href="tel:+498263960265" className="btn-secondary">
                <span className="btn-label">Mietgerät reservieren</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Info Box: Opening Hours & Address */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)] mb-12">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
            className="kit-card p-6 rounded-[var(--radius-card)] border border-border/60"
          >
            <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block">Öffnungszeiten</span>
            <div className="mt-3 space-y-1 text-[length:var(--text-body)] [font-family:var(--font-body)]">
              <p><span className="font-medium text-foreground">Mo–Do:</span> 7:30–17:30 Uhr</p>
              <p><span className="font-medium text-foreground">Fr:</span> 7:30–12:00 Uhr</p>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
            className="kit-card p-6 rounded-[var(--radius-card)] border border-border/60"
          >
            <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block">Adresse</span>
            <div className="mt-3 text-[length:var(--text-body)] [font-family:var(--font-body)]">
              <p className="font-medium text-foreground">Baugeschäft Erdinger GmbH</p>
              <p className="text-muted-foreground">Hirtenlohweg 10</p>
              <p className="text-muted-foreground">87739 Breitenbrunn</p>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
            className="kit-card p-6 rounded-[var(--radius-card)] border border-border/60 flex flex-col justify-between"
          >
            <div>
              <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block">Kontakt</span>
              <p className="mt-3 text-[length:var(--text-body)] [font-family:var(--font-body)] text-foreground">Telefon: +49 8263 960265</p>
            </div>
            <div className="pt-4">
              <a href="tel:+498263960265" className="btn-primary">
                <span className="btn-label">Anrufen</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* OpenStreetMap Karte */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: "1rem" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.35 }}
          className="kit-card rounded-[var(--radius-card)] border border-border/60 overflow-hidden p-6"
        >
          <h2 className="text-[length:var(--text-h3)] font-medium mb-4 [font-family:var(--font-heading)] text-foreground">Anfahrt & Standort</h2>
          <div className="relative h-96 w-full overflow-hidden rounded-[var(--radius-image)] border border-border/40">
            <iframe
              title="OpenStreetMap Standort Hirtenlohweg 10, 87739 Breitenbrunn"
              width="100%"
              height="100%"
              className="border-0"
              src="https://www.openstreetmap.org/export/embed.html?bbox=10.3700%2C48.1200%2C10.4200%2C48.1600&amp;layer=mapnik&amp;marker=48.1388%2C10.3955"
            />
          </div>
          <div className="mt-3 text-right">
            <a
              href="https://www.openstreetmap.org/?mlat=48.1388&amp;mlon=10.3955#map=15/48.1388/10.3955"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[length:var(--text-small)] text-muted-foreground hover:underline [font-family:var(--font-body)]"
            >
              Größere Karte auf OpenStreetMap anzeigen
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
