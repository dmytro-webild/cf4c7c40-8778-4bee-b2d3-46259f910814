import { motion, useReducedMotion } from "motion/react";
import ContactColumnWindow from "@/components/sections/contact/ContactColumnWindow";
import ContactPersonSection from "@/components/sections/team/ContactPersonSection";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";

const wipe = [0.65, 0, 0.35, 1] as const;

export default function KontaktPage() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <div className="pt-24 bg-background text-foreground">
      <div className="mx-auto w-[var(--container)] mb-8 flex flex-col gap-4">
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
            Anfrage & Kontakt
          </motion.p>
        </motion.div>

        <MaskedLineReveal
          tag="h1"
          text="Kontaktieren Sie uns"
          duration={kit.base}
          ease={kit.ease}
          className="text-balance text-[length:var(--text-h1)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground"
        />

        <p className="text-[length:var(--text-body-lg)] text-muted-foreground max-w-2xl [font-family:var(--font-body)]">
          Haben Sie Fragen zu Ihrem Bauvorhaben, benötigen Sie Baustoffe oder wollen Sie ein Mietgerät anfragen? Rufen Sie uns an oder senden Sie uns eine Nachricht.
        </p>
      </div>

      <ContactPersonSection
        label="Ihr Ansprechpartner"
        name="Holger Erdinger"
        role="Geschäftsführer"
        phone="08263 960265"
        button={{
          text: "Jetzt anrufen",
          href: "tel:+498263960265"
        }}
        placeholderText="[TEAMFOTO FOLGT]"
      />

      <div id="contact-form">
        <ContactColumnWindow
          title="Projekt anfragen"
          submitText="Anfrage senden"
          successText="Danke! Wir melden uns schnellstmöglich."
          sendingText="Wird gesendet..."
          errorText="Bitte erneut versuchen."
          labels={{
            name: "Name",
            company: "Telefonnummer",
            email: "E-Mail (optional)",
            message: "Ihre Nachricht"
          }}
          rightContent={
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="kit-card p-5 rounded-[var(--radius-card)] border border-border/60">
                  <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block">Adresse</span>
                  <div className="mt-2 text-[length:var(--text-body)] [font-family:var(--font-body)]">
                    <p className="font-medium text-foreground">Baugeschäft Erdinger GmbH</p>
                    <p className="text-muted-foreground">Hirtenlohweg 10</p>
                    <p className="text-muted-foreground">87739 Breitenbrunn</p>
                  </div>
                </div>

                <div className="kit-card p-5 rounded-[var(--radius-card)] border border-border/60">
                  <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block">Öffnungszeiten</span>
                  <div className="mt-2 space-y-1 text-[length:var(--text-body)] [font-family:var(--font-body)]">
                    <p><span className="font-medium text-foreground">Mo–Do:</span> 7:30–17:30 Uhr</p>
                    <p><span className="font-medium text-foreground">Fr:</span> 7:30–12:00 Uhr</p>
                  </div>
                </div>

                <div className="kit-card p-5 rounded-[var(--radius-card)] border border-border/60 sm:col-span-2">
                  <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block">E-Mail & Telefon</span>
                  <div className="mt-2 flex flex-wrap gap-y-1 gap-x-6 text-[length:var(--text-body)] [font-family:var(--font-body)]">
                    <p>
                      <span className="font-medium text-foreground">E-Mail:</span>{" "}
                      <a href="mailto:mail@erdinger-bau.de" className="underline hover:text-accent">mail@erdinger-bau.de</a>
                    </p>
                    <p>
                      <span className="font-medium text-foreground">Telefon:</span>{" "}
                      <a href="tel:+498263960265" className="underline hover:text-accent">+49 8263 960265</a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="kit-card rounded-[var(--radius-card)] border border-border/60 overflow-hidden p-4">
                <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block mb-3">Anfahrt & Standort</span>
                <div className="relative h-64 w-full overflow-hidden rounded-[var(--radius-image)] border border-border/40">
                  <iframe
                    title="OpenStreetMap Standort Hirtenlohweg 10, 87739 Breitenbrunn"
                    width="100%"
                    height="100%"
                    className="border-0"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=10.3700%2C48.1200%2C10.4200%2C48.1600&amp;layer=mapnik&amp;marker=48.1388%2C10.3955"
                  />
                </div>
                <div className="mt-2 text-right">
                  <a
                    href="https://www.openstreetmap.org/?mlat=48.1388&amp;mlon=10.3955#map=15/48.1388/10.3955"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[length:var(--text-small)] text-muted-foreground underline hover:text-accent"
                  >
                    Größere Karte anzeigen
                  </a>
                </div>
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}
