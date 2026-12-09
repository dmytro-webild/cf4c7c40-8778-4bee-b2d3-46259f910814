import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";

const wipe = [0.65, 0, 0.35, 1] as const;

const jobs = [
  { title: "Maurer (m/w/d)", type: "Festanstellung", location: "Breitenbrunn & Baustellen Region Unterallgäu" },
  { title: "Baufacharbeiter (m/w/d)", type: "Festanstellung", location: "Breitenbrunn & Baustellen Region Unterallgäu" },
  { title: "Ausbildung Maurer (m/w/d)", type: "Ausbildung", location: "Breitenbrunn" },
];

export default function KarrierePage() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const form = useSiteForm();

  return (
    <div className="pt-24 pb-[var(--section-space)] bg-background text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl flex flex-col gap-4">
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
                Karriere
              </motion.p>
            </motion.div>

            <MaskedLineReveal
              tag="h1"
              text="Arbeiten bei Erdinger Bau"
              duration={kit.base}
              ease={kit.ease}
              className="text-balance text-[length:var(--text-h1)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-foreground"
            />

            <p className="text-[length:var(--text-body-lg)] text-muted-foreground [font-family:var(--font-body)]">
              Wir sind ein dynamisches und bodenständiges Bauunternehmen in Breitenbrunn. Zur Verstärkung unseres Teams suchen wir engagierte Mitarbeiter und Nachwuchskräfte.
            </p>
          </div>
          <a href="tel:+498263960265" className="btn-primary shrink-0 self-start md:self-auto">
            <span className="btn-label">Einfach anrufen</span>
          </a>
        </div>

        {/* Offene Stellen */}
        <div className="mb-12">
          <h2 className="text-[length:var(--text-h2)] font-medium mb-6 [font-family:var(--font-heading)] text-foreground">Offene Stellen</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
            {jobs.map((job, idx) => (
              <motion.div
                key={job.title}
                initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: idx * 0.1 }}
                className="kit-card p-6 rounded-[var(--radius-card)] border border-border/60 flex flex-col justify-between"
              >
                <div>
                  <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block">{job.type}</span>
                  <h3 className="text-[length:var(--text-h3)] font-medium my-2 [font-family:var(--font-heading)] text-foreground">{job.title}</h3>
                  <p className="text-[length:var(--text-small)] text-muted-foreground mb-6 [font-family:var(--font-body)]">{job.location}</p>
                </div>
                <div className="pt-2">
                  <a href="#kurzbewerbung" className="btn-secondary self-start">
                    <span className="btn-label">Jetzt bewerben</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Vorteile */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
          className="kit-card p-8 rounded-[var(--radius-card)] border border-border/60 mb-12 flex flex-col gap-3"
        >
          <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block">Warum zu uns?</span>
          <h2 className="text-[length:var(--text-h2)] font-medium [font-family:var(--font-heading)] text-foreground">Ihre Vorteile bei Baugeschäft Erdinger GmbH</h2>
          <div className="p-6 bg-background/80 rounded border border-border/50 [font-family:var(--font-label)] text-[length:var(--text-body)] text-foreground mt-2">
            [VORTEILE]
          </div>
        </motion.div>

        {/* Kurzbewerbung */}
        <motion.div
          id="kurzbewerbung"
          initial={reduce ? false : { opacity: 0, y: "1.5rem" }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
          className="kit-card p-[clamp(2rem,4vw,4rem)] rounded-[var(--radius-card)] border border-border/60"
        >
          <div className="max-w-2xl mb-8 flex flex-col gap-2">
            <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold block">Schnell & unkompliziert</span>
            <h2 className="text-[length:var(--text-h2)] font-medium [font-family:var(--font-heading)] text-foreground">Kurzbewerbung</h2>
            <p className="text-[length:var(--text-body)] text-muted-foreground [font-family:var(--font-body)]">
              Senden Sie uns Ihre Kontaktdaten. Wir rufen Sie gerne für ein kurzes Kennenlernen zurück.
            </p>
          </div>

          <form onSubmit={form.onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
            {form.honeypot}
            <label className="flex flex-col gap-2">
              <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Name</span>
              <input
                name="name"
                type="text"
                required
                className="w-full min-w-0 border-b border-input bg-transparent py-2.5 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Telefon</span>
              <input
                name="phone"
                type="tel"
                required
                className="w-full min-w-0 border-b border-input bg-transparent py-2.5 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground"
              />
            </label>

            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Gewünschte Stelle</span>
              <select
                name="stelle"
                required
                defaultValue="Maurer (m/w/d)"
                className="w-full min-w-0 border-b border-input bg-transparent py-2.5 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground [&>option]:bg-card [&>option]:text-card-foreground"
              >
                <option value="Maurer (m/w/d)">Maurer (m/w/d)</option>
                <option value="Baufacharbeiter (m/w/d)">Baufacharbeiter (m/w/d)</option>
                <option value="Ausbildung Maurer (m/w/d)">Ausbildung Maurer (m/w/d)</option>
                <option value="Sonstiges">Sonstiges</option>
              </select>
            </label>

            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="[font-family:var(--font-label)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Nachricht</span>
              <textarea
                name="message"
                rows={3}
                required
                placeholder="Kurze Nachricht zu Ihrer Erfahrung..."
                className="w-full resize-none border-b border-input bg-transparent py-2.5 text-[length:var(--text-body)] text-foreground outline-none transition-colors focus:border-foreground"
              />
            </label>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-4 mt-2">
              <button
                type="submit"
                disabled={form.sent || form.sending}
                className="btn-primary"
              >
                <span className="btn-label">
                  {form.sending ? "Wird gesendet..." : form.failed ? "Fehler, bitte nochmals versuchen" : "Bewerbung absenden"}
                </span>
              </button>
              <a href="tel:+498263960265" className="btn-secondary">
                <span className="btn-label">Einfach anrufen</span>
              </a>
              {form.sent && (
                <p role="status" className="text-[length:var(--text-small)] text-muted-foreground w-full">
                  Vielen Dank für Ihre Bewerbung! Wir melden uns zeitnah bei Ihnen.
                </p>
              )}
              <p className="text-[length:var(--text-small)] text-muted-foreground w-full mt-2">
                Ihre Angaben werden nur zur Bearbeitung Ihrer Bewerbung verwendet. Mehr in der{" "}
                <a href="/datenschutz" className="underline hover:text-foreground">Datenschutzerklärung</a>.
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
