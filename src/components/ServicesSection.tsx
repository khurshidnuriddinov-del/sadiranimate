import { motion } from "framer-motion";
import { Box, Film, Gamepad2, Video } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useI18n } from "../lib/i18n";

export function ServicesSection() {
  const { t } = useI18n();

  const services = [
    { icon: Box, title: t.svc3d, desc: t.svc3dDesc },
    { icon: Film, title: t.svcAnim, desc: t.svcAnimDesc },
    { icon: Gamepad2, title: t.svcGame, desc: t.svcGameDesc },
    { icon: Video, title: t.svcVideo, desc: t.svcVideoDesc },
  ];

  return (
    <section className="section-padding bg-surface">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">{t.whatWeDo}</p>
          <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
            {t.ourServices} <span className="text-gradient">{t.ourServicesAccent}</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to="/menu"
                className="hover-lift group block rounded-2xl border border-border bg-card p-7 text-left"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <s.icon size={22} />
                </div>
                <h3 className="font-heading text-base font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
