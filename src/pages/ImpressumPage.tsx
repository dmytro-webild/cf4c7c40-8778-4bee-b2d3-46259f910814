import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";

const wipe = [0.65, 0, 0.35, 1] as const;

export default function ImpressumPage() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <div className="pt-24 pb-[var(--section-space)] bg-background text-foreground">
      <div className="mx-auto w-[var(--container)] max-w-3xl">
        <div className="mb-8 flex flex-col gap-4">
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
              Rechtliches
            </motion.p>
          </motion.div>

          <MaskedLineReveal
            tag="h1"
            text="Impressum"
            duration={kit.base}
            ease={kit.ease}
            className="text-balance text-[length:var(--text-h1)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground"
          />
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
          className="kit-card p-[clamp(2rem,3vw,3.5rem)] rounded-[var(--radius-card)] border border-border/60 space-y-8"
        >
          <div>
            <h2 className="text-[length:var(--text-h3)] font-medium mb-3 [font-family:var(--font-heading)] text-foreground">Angaben gemäß § 5 TMG</h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground [font-family:var(--font-body)] leading-relaxed">
              Baugeschäft Erdinger GmbH<br />
              Mühlgraben 3<br />
              87739 Breitenbrunn
            </p>
          </div>

          <div>
            <h2 className="text-[length:var(--text-h3)] font-medium mb-3 [font-family:var(--font-heading)] text-foreground">Vertreten durch</h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground [font-family:var(--font-body)] leading-relaxed">
              Geschäftsführer: Holger Erdinger
            </p>
          </div>

          <div>
            <h2 className="text-[length:var(--text-h3)] font-medium mb-3 [font-family:var(--font-heading)] text-foreground">Kontakt</h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground [font-family:var(--font-body)] leading-relaxed">
              Telefon:{" "}
              <a href="tel:+498263960265" className="underline hover:text-accent font-medium text-foreground">
                +49 8263 960265
              </a>
              <br />
              E-Mail:{" "}
              <a href="mailto:mail@erdinger-bau.de" className="underline hover:text-accent font-medium text-foreground">
                mail@erdinger-bau.de
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-[length:var(--text-h3)] font-medium mb-3 [font-family:var(--font-heading)] text-foreground">Registereintrag</h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground [font-family:var(--font-body)] leading-relaxed">
              Eintragung im Handelsregister.<br />
              Registergericht: Amtsgericht Memmingen<br />
              Registernummer: HRB 15692
            </p>
          </div>

          <div>
            <h2 className="text-[length:var(--text-h3)] font-medium mb-3 [font-family:var(--font-heading)] text-foreground">Umsatzsteuer-ID</h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground [font-family:var(--font-body)] leading-relaxed">
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
              <span className="[font-family:var(--font-label)] font-semibold text-foreground">[EINTRAGEN]</span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
