import { motion, useReducedMotion } from "motion/react";
import { Phone, Building2 } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { useKitMotion } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactPersonSectionProps = {
  label?: string;
  name?: string;
  role?: string;
  phone?: string;
  button?: { text: string; href: string };
  placeholderText?: string;
  ariaLabel?: string;
  className?: string;
};

const wipe = [0.65, 0, 0.35, 1] as const;

export default function ContactPersonSection({
  label = "Ihr Ansprechpartner",
  name = "Holger Erdinger",
  role = "Geschäftsführer",
  phone = "08263 960265",
  button = { text: "Projekt anfragen", href: "#contact" },
  placeholderText = "[TEAMFOTO FOLGT]",
  ariaLabel,
  className,
}: ContactPersonSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const formattedPhoneLink = `tel:${phone.replace(/\s+/g, "")}`;

  return (
    <section
      aria-label={ariaLabel ?? label}
      className={cn("relative z-10 bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2rem,3vw,3rem)]">
        {label && (
          <motion.div
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: kit.fast, ease: wipe }}
            className="self-start origin-left bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground"
          >
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: kit.fast, delay: kit.fast }}
              className="whitespace-nowrap [font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]"
            >
              {label}
            </motion.p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 items-stretch gap-[clamp(2rem,4vw,4rem)] lg:grid-cols-12">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
            className="kit-card flex flex-col justify-between p-[clamp(2rem,4vw,3.5rem)] lg:col-span-6 xl:col-span-7"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5 text-muted-foreground [font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                <Building2 className="size-4 text-primary shrink-0" />
                <span>Baugeschäft Erdinger GmbH</span>
              </div>

              <div className="mt-2">
                <MaskedLineReveal
                  tag="h2"
                  text={name}
                  duration={kit.base}
                  ease={kit.ease}
                  className="text-balance text-[length:var(--text-h2)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground"
                />
                <p className="mt-2 text-[length:var(--text-body-lg)] text-muted-foreground font-normal [font-family:var(--font-body)]">
                  {role}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <p className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Direkter Kontakt
                </p>
                <a
                  href={formattedPhoneLink}
                  className="group inline-flex items-center gap-3.5 text-[length:var(--text-h3)] font-medium text-foreground transition-colors hover:text-primary [font-family:var(--font-heading)]"
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform group-hover:scale-105">
                    <Phone className="size-5" />
                  </span>
                  <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-primary">
                    {phone}
                  </span>
                </a>
              </div>
            </div>

            {button && (
              <div className="mt-10 pt-6 border-t border-border/40">
                <HydraArrowPill text={button.text} href={button.href} tone="deep" />
              </div>
            )}
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
            className="kit-card relative flex min-h-[320px] flex-col items-center justify-center p-[clamp(2rem,4vw,3.5rem)] text-center border-2 border-dashed border-border/70 lg:col-span-6 lg:min-h-full xl:col-span-5"
          >
            <div className="flex max-w-xs flex-col items-center gap-4">
              <div className="flex size-16 items-center justify-center rounded-full bg-background shadow-xs border border-border/80">
                <Building2 className="size-7 text-muted-foreground/80" />
              </div>
              <p className="[font-family:var(--font-label)] text-[length:var(--text-body)] font-semibold tracking-wider text-foreground">
                {placeholderText}
              </p>
              <p className="text-[length:var(--text-small)] text-muted-foreground [font-family:var(--font-body)]">
                Aktuelles Gruppenfoto des Baugeschäft Erdinger GmbH Teams wird in Kürze ergänzt.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
