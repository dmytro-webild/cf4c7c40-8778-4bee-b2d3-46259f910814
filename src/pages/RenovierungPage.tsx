import { motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { useKitMotion } from "@/components/kit/kitMotion";

const wipe = [0.65, 0, 0.35, 1] as const;

const services = [
  {
    title: "Renovierung",
    description: "Werterhalt und Frischekur für Ihre Räume. Wir erneuern Oberflächen, Decken, Böden und Wände fachgerecht mit modernen Materialien.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301166-9yefr7tt.png?_wi=1",
    imageAlt: "Hochwertiger Innenausbau und Renovierung"
  },
  {
    title: "Sanierung",
    description: "Energetische und bautechnische Sanierung bestehender Gebäude. Wir beseitigen Feuchtigkeit, erneuern die Substanz und steigern den Gebäudewert.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301169-kld0a56u.png?_wi=1",
    imageAlt: "Mauerwerkssanierung und Rohbau"
  },
  {
    title: "Umbau",
    description: "Geänderte Lebensbedürfnisse erfordern neue Grundrisse. Wir realisieren Wanddurchbrüche, Raumaufteilungen und Anbauten sicher und präzise.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301172-izuk5y07.png?_wi=1",
    imageAlt: "Umbau und Grundrissanpassung"
  },
  {
    title: "Innenausbau",
    description: "Höchste Handwerkskunst im Innenbereich: Fachgerechter Trockenbau, Treppenbau, Kaminintegration und stilvolle Raumgestaltung.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301166-9yefr7tt.png?_wi=2",
    imageAlt: "Moderner Innenausbau mit Holztreppe"
  }
];

export default function RenovierungPage() {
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
            text="Renovierung & Umbau"
            duration={kit.base}
            ease={kit.ease}
            className="text-balance text-[length:var(--text-h1)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground"
          />

          <p className="text-[length:var(--text-body-lg)] text-muted-foreground [font-family:var(--font-body)]">
            Bringen Sie neues Leben in bestehende Gebäude. Wir begleiten Ihre Renovierung, Sanierung oder Ihren Umbau kompetent von der ersten Beratung bis zum schlüsselfertigen Finish.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--gap)]">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: idx * 0.1 }}
              className="kit-card flex flex-col justify-between rounded-[var(--radius-card)] border border-border/60 p-[clamp(1.25rem,2vw,1.75rem)]"
            >
              <div>
                <div className="relative h-56 w-full mb-6 overflow-hidden rounded-[var(--radius-image)] border border-border/40">
                  <Media src={service.imageSrc} alt={service.imageAlt} className="h-full w-full object-cover" />
                </div>
                <h2 className="text-[length:var(--text-h3)] font-medium mb-3 [font-family:var(--font-heading)] text-foreground">{service.title}</h2>
                <p className="text-[length:var(--text-body)] text-muted-foreground mb-6 [font-family:var(--font-body)]">{service.description}</p>
              </div>
              <div className="pt-2">
                <HydraArrowPill text="Projekt anfragen" href="/kontakt" tone="deep" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
