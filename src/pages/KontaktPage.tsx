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
          images={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301167-ro2qjkjs.png?_wi=3",
              imageAlt: "MAN LKW von Baugeschäft Erdinger GmbH"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301172-izuk5y07.png?_wi=4",
              imageAlt: "Rohbau Einfamilienhaus in Breitenbrunn"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301169-kld0a56u.png?_wi=4",
              imageAlt: "Rohbaustelle Massivbau Baugeschäft Erdinger GmbH"
            },
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3N8dBFqWNaF9SoMUD0vlEFFOzBK/uploaded-1796832301166-9yefr7tt.png?_wi=3",
              imageAlt: "Moderner Innenausbau und Holztreppe"
            }
          ]}
          sendingText="Wird gesendet..."
          errorText="Bitte erneut versuchen."
          labels={{
            name: "Name",
            company: "Telefonnummer",
            email: "E-Mail (optional)",
            message: "Ihre Nachricht"
          }}
        />
      </div>
    </div>
  );
}
