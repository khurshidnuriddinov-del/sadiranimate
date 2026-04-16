import { motion } from "framer-motion";
import { Box, Film, Gamepad2, Video } from "lucide-react";
import { Link } from "@tanstack/react-router";

const services = [
  { icon: Box, title: "3D Furniture Modeling", desc: "High-fidelity 3D models of chairs, tables, shelves, and custom furniture." },
  { icon: Film, title: "Animation Production", desc: "Professional cartoon, product, and explainer animations." },
  { icon: Gamepad2, title: "Game Assets", desc: "Optimized 3D assets and animations ready for game engines." },
  { icon: Video, title: "Video Editing", desc: "Cinematic cuts, motion graphics, and promotional videos." },
];

export function ServicesSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">What We Do</p>
          <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
            Our <span className="text-gradient">Services</span>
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
