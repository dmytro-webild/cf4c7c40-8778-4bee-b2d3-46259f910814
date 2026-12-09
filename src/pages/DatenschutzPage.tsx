import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";

const wipe = [0.65, 0, 0.35, 1] as const;

export default function DatenschutzPage() {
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
            text="Datenschutzerklärung"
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
          className="kit-card p-[clamp(2rem,3vw,3.5rem)] rounded-[var(--radius-card)] border border-border/60"
        >
          <p className="[font-family:var(--font-label)] text-[length:var(--text-body)] text-foreground">
            [DATENSCHUTZERKLÄRUNG HIER EINFÜGEN]
          </p>
        </motion.div>
      </div>
    </div>
  );
}
