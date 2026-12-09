import { motion, useReducedMotion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { useKitMotion } from "@/components/kit/kitMotion";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TestimonialsSectionProps = {
  label?: string;
  title?: string;
  googleRatingText?: string;
  button?: { text: string; href: string; target?: string; rel?: string };
  ariaLabel?: string;
  className?: string;
};

const wipe = [0.65, 0, 0.35, 1] as const;

export default function TestimonialsSection({
  label = "Kundenstimmen",
  title = "Das sagen unsere Bauherren",
  googleRatingText = "5,0 von 5 Sternen bei Google (5 Bewertungen)",
  button = {
    text: "Bewerten Sie uns bei Google",
    href: "https://search.google.com/local/writereview?placeid=ChIJq9lpEp34m0cRFbatXiaeQfw",
    target: "_blank",
    rel: "noopener noreferrer",
  },
  ariaLabel,
  className,
}: TestimonialsSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const reviews = [
    {
      quote:
        "Herzlichen Dank für die herausragende Leistung während unseres Bauprojekts. Die pünktliche Fertigstellung, eure professionelle Herangehensweise und die hohe Qualität haben uns wirklich erfreut. Wir sind sehr zufrieden und empfehlen euch mit voller Überzeugung weiter.",
      author: "Taner, Google-Bewertung, 2023",
      rating: 5,
    },
    {
      quote:
        "Wir möchten Danke sagen für eure tolle und stets sehr zuverlässige & saubere Arbeit! Wir sind rundum glücklich und hätten mit keinem besseren Bauunternehmen unseren Traum vom Eigenheim erfüllen können. Wir haben uns von euch stets bestens beraten und unterstützt gefühlt und sind mehr als nur zufrieden.",
      author: "Marcus und Tatjana aus Edelstetten, Google-Bewertung, 2022",
      rating: 5,
    },
  ];

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative z-10 bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2rem,3vw,3.5rem)]">
        <div className="flex flex-col items-start gap-4">
          {label && (
            <motion.div
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: kit.fast, ease: wipe }}
              className="origin-left bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground"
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

          <div className="flex flex-col gap-3">
            <MaskedLineReveal
              tag="h2"
              text={title}
              duration={kit.base}
              ease={kit.ease}
              className="text-balance text-[length:var(--text-h2)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground"
            />

            <motion.div
              initial={reduce ? false : { opacity: 0, y: "0.5rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
              className="inline-flex flex-wrap items-center gap-2.5 rounded-full bg-card px-4 py-2 border border-border/60 text-[length:var(--text-small)] font-medium text-foreground"
            >
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="[font-family:var(--font-body)] text-foreground/90 font-normal">
                {googleRatingText}
              </span>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[clamp(1.5rem,2.5vw,2.5rem)] md:grid-cols-2">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 + idx * 0.15 }}
              className="kit-card flex flex-col justify-between p-[clamp(2rem,3vw,3rem)] shadow-xs border border-border/50"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="size-7 text-muted-foreground/30" />
                </div>

                <p className="text-[length:var(--text-body-lg)] leading-relaxed text-foreground font-normal [font-family:var(--font-body)]">
                  "{review.quote}"
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-border/40">
                <p className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  – {review.author}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {button && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.3 }}
            className="self-start pt-2"
          >
            <HydraArrowPill
              text={button.text}
              href={button.href}
              target={button.target}
              rel={button.rel}
              tone="deep"
            />
          </motion.div>
        )}
      </div>
    </section>
  );
}
