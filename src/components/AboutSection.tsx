import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">About Us</p>
          <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
            Crafting Digital <span className="text-gradient">Masterpieces</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Sadir Animation is a professional creative studio specializing in high-fidelity 3D furniture modeling,
            animation production, game assets, and cinematic video editing. We transform ideas into stunning
            visual experiences with precision and artistry.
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
            { value: "15+", label: "Years Experience" },
            { value: "500+", label: "Projects Delivered" },
            { value: "50+", label: "Happy Clients" },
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
