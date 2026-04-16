import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import { useI18n } from "../lib/i18n";
import founderPhoto from "../assets/sadriddin-akramov.png";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Sadir Animation" },
      { name: "description", content: "Get in touch with Sadriddin Akramov, founder of Sadir Animation." },
      { property: "og:title", content: "Contact — Sadir Animation" },
      { property: "og:description", content: "Reach out for 3D modeling, animation, and video production." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useI18n();

  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-14 text-center"
          >
            <h1 className="font-heading text-4xl font-bold text-foreground md:text-6xl">
              {t.meetThe} <span className="text-gradient-multi">{t.founder}</span>
            </h1>
            <p className="mt-4 text-muted-foreground">{t.founderSubtitle}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-border bg-card p-8 md:p-12"
          >
            <div className="flex flex-col items-start gap-8 md:flex-row md:items-center">
              <div className="h-48 w-48 flex-shrink-0 overflow-hidden rounded-2xl">
                <img src={founderPhoto} alt={t.founderName} className="h-full w-full object-cover" width={192} height={192} />
              </div>
              <div className="flex-1">
                <h2 className="font-heading text-2xl font-bold text-foreground md:text-3xl">{t.founderName}</h2>
                <p className="mt-1 text-sm font-semibold text-primary">{t.founderRole}</p>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{t.founderDesc}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="tel:+998914485530" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent">
                    <Phone size={16} className="text-primary" /> +998 91 448 55 30
                  </a>
                  <a href="https://t.me/AkramovVFX" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent">
                    <Mail size={16} className="text-primary" /> {t.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              { title: t.studioLocation, desc: t.studioLocationDesc },
              { title: t.workingHours, desc: t.workingHoursDesc },
              { title: t.responseTime, desc: t.responseTimeDesc },
            ].map((info, i) => (
              <motion.div key={info.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.1 }} className="rounded-2xl border border-border bg-card p-6">
                <h4 className="font-heading text-lg font-semibold text-foreground">{info.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{info.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
