import { motion } from "framer-motion";
import { useI18n } from "../lib/i18n";

export function AboutSection() {
  const { t } = useI18n();

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">{t.aboutLabel}</p>
          <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
            {t.aboutTitle} <span className="text-gradient">{t.aboutTitleAccent}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {t.aboutDesc}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-12 grid gap-6 sm:grid-cols-3"
        >
          {[
            { value: "15+", label: t.yearsExp },
            { value: "500+", label: t.projectsDel },
            { value: "50+", label: t.happyClients },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-border bg-card p-6">
              <p className="font-heading text-3xl font-bold text-gradient">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
