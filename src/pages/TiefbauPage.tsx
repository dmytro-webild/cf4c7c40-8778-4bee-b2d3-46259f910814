import { motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { useKitMotion } from "@/components/kit/kitMotion";

const wipe = [0.65, 0, 0.35, 1] as const;

export default function TiefbauPage() {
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
              Leistungsbereich
            </motion.p>
          </motion.div>

          <MaskedLineReveal
            tag="h1"
            text="Tiefbau"
            duration={kit.base}
            ease={kit.ease}
            className="text-balance text-[length:var(--text-h1)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground"
          />

          <p className="text-[length:var(--text-body-lg)] text-muted-foreground [font-family:var(--font-body)]">
            Fachgerechte Tiefbauarbeiten bilden das stabile Fundament für jedes Bauvorhaben. Mit modernem Fuhrpark schaffen wir verlässliche Strukturen im Baugrund.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--gap)] mb-12">
          {/* Main Item */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.05 }}
            className="kit-card rounded-[var(--radius-card)] overflow-hidden border border-border/60 p-[clamp(1.25rem,2vw,1.75rem)] flex flex-col justify-between"
          >
            <div>
              <div className="relative h-56 w-full mb-6 overflow-hidden rounded-[var(--radius-image)] border border-border/40">
                <Media
                  src="https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301167-ro2qjkjs.png?_wi=1"
                  alt="Baugeschäft Erdinger GmbH Fuhrpark und Tiefbau-Maschinen"
                  className="h-full w-full object-cover"
                />
              </div>
              <h2 className="text-[length:var(--text-h3)] font-medium mb-3 [font-family:var(--font-heading)] text-foreground">Erdarbeiten und Fundamente</h2>
              <p className="text-[length:var(--text-body)] text-muted-foreground mb-6 [font-family:var(--font-body)]">
                Präzise Erdaushubarbeiten, Gründungen, Schotterbetten und die Vorbereitung tragfähiger Fundamente für Wohn- und Gewerbebauten.
              </p>
            </div>
            <div className="pt-2">
              <HydraArrowPill text="Projekt anfragen" href="/kontakt" tone="deep" />
            </div>
          </motion.div>

          {/* Placeholder Item */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
            className="kit-card rounded-[var(--radius-card)] border border-border/60 p-[clamp(1.25rem,2vw,1.75rem)] flex flex-col justify-between"
          >
            <div>
              <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block mb-2">Weitere Leistungen</span>
              <h2 className="text-[length:var(--text-h3)] font-medium mb-3 [font-family:var(--font-heading)] text-foreground">[TIEFBAU-LEISTUNGEN]</h2>
              <p className="text-[length:var(--text-body)] text-muted-foreground mb-6 [font-family:var(--font-body)]">
                Wir beraten Sie gerne individuell zu allen spezifischen Anforderungen in der Geländemodellierung und Tiefbauabwicklung.
              </p>
            </div>
            <div className="pt-2">
              <a href="/kontakt" className="btn-secondary">
                <span className="btn-label">Beratung anfordern</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Callout / Hinweis */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: "1rem" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.25 }}
          className="kit-card p-[clamp(1.5rem,3vw,2.5rem)] rounded-[var(--radius-card)] border border-border/60 bg-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div>
            <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">Hinweis</span>
            <p className="text-[length:var(--text-body-lg)] font-medium mt-1 [font-family:var(--font-heading)] text-foreground">
              Leistungsumfang nach Absprache
            </p>
            <p className="text-[length:var(--text-small)] text-muted-foreground mt-1 [font-family:var(--font-body)]">
              Rufen Sie uns direkt an oder senden Sie uns Ihre Pläne für ein unverbindliches Angebot.
            </p>
          </div>
          <a href="tel:+498263960265" className="btn-primary shrink-0">
            <span className="btn-label">Anrufen: 08263 960265</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
