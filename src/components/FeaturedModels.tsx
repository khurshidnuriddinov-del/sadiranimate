import { motion } from "framer-motion";

const models = [
  { name: "Modern Chair", emoji: "🪑" },
  { name: "Office Table", emoji: "🪵" },
  { name: "Wall Shelf", emoji: "📚" },
  { name: "Work Desk", emoji: "🖥️" },
  { name: "Luxury Sofa", emoji: "🛋️" },
];

export function FeaturedModels() {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Portfolio</p>
          <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">Featured Models</h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {models.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="hover-lift group flex flex-col items-center rounded-2xl border border-border bg-card p-6"
            >
              <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-surface text-5xl transition-transform group-hover:scale-110">
                {m.emoji}
              </div>
              <h3 className="font-heading text-sm font-semibold text-foreground">{m.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">3D Model</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
