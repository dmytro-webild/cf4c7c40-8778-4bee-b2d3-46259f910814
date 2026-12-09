import { motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { useKitMotion } from "@/components/kit/kitMotion";

const wipe = [0.65, 0, 0.35, 1] as const;

const items = [
  {
    title: "Einfamilienhäuser",
    description: "Von der individuellen Planung bis zur handwerklichen Umsetzung: Wir bauen Ihr Einfamilienhaus in solider Massivbauweise mit höchster Energieeffizienz und Werthaltigkeit.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301172-izuk5y07.png?_wi=1",
    imageAlt: "Fertiggestellter Rohbau eines Einfamilienhauses von Baugeschäft Erdinger GmbH"
  },
  {
    title: "Rohbau",
    description: "Der Rohbau ist das Herzstück jedes Bauvorhabens. Wir erstellen präzises Mauerwerk und Massivbauten mit regionalen Baustoffen für maximale Langlebigkeit.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301169-kld0a56u.png?_wi=1",
    imageAlt: "Rohbaustelle mit Ziegelmauerwerk"
  },
  {
    title: "Kellerbau",
    description: "Ob Nutzkeller oder Wohnkeller: Wir realisieren wasserdichte Kellerkonstruktionen (Weiße Wanne) exakt abgestimmt auf Ihre Baugrundverhältnisse.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301169-kld0a56u.png?_wi=2",
    imageAlt: "Kellerbau und Fundamentarbeiten"
  },
  {
    title: "Bodenplatte",
    description: "Eine tragfähige Fundamentplatte bildet die sichere Grundlage Ihres Hauses. Wir sorgen für fachgerechten Erdaushub, Dämmung und exakte Bewehrung.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301172-izuk5y07.png?_wi=2",
    imageAlt: "Bodenplatten- und Betonarbeiten"
  },
  {
    title: "Stahlbeton",
    description: "Moderne Stahlbetonarbeiten für Decken, Träger und tragende Bauteile – statisch geprüft und mit höchster Präzision vor Ort gegossen.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301169-kld0a56u.png?_wi=3",
    imageAlt: "Stahlbetonarbeiten auf der Baustelle"
  },
  {
    title: "Dachstuhl",
    description: "Passgenauer Einsatz und Vorbereitung für den Dachstuhl sowie zügige Eindeckung für eine dauerhaft geschützte Gebäudehülle.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301166-9yefr7tt.png?_wi=1",
    imageAlt: "Dachstuhl und Innenausbau"
  }
];

export default function HochbauPage() {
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
            text="Hochbau"
            duration={kit.base}
            ease={kit.ease}
            className="text-balance text-[length:var(--text-h1)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground"
          />

          <p className="text-[length:var(--text-body-lg)] text-muted-foreground [font-family:var(--font-body)]">
            Als Ihr erfahrener Baupartner im Unterallgäu stehen wir für meisterhafte Ausführung in solider Massivbauweise. Von der Bodenplatte bis zum Dachstuhl begleiten wir Ihr Projekt zuverlässig.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)]">
          {items.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: idx * 0.08 }}
              className="kit-card flex flex-col justify-between rounded-[var(--radius-card)] overflow-hidden border border-border/60 p-[clamp(1.25rem,2vw,1.75rem)]"
            >
              <div>
                <div className="relative h-48 w-full mb-6 overflow-hidden rounded-[var(--radius-image)] border border-border/40">
                  <Media src={item.imageSrc} alt={item.imageAlt} className="h-full w-full object-cover" />
                </div>
                <h2 className="text-[length:var(--text-h3)] font-medium mb-3 [font-family:var(--font-heading)] text-foreground">{item.title}</h2>
                <p className="text-[length:var(--text-body)] text-muted-foreground mb-6 [font-family:var(--font-body)]">{item.description}</p>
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
