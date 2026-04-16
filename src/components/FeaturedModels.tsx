import { motion } from "framer-motion";
import { useI18n } from "../lib/i18n";
import modelDiningSet from "../assets/model-dining-set.jpg";
import modelRoundTable from "../assets/model-round-table.jpg";
import modelShelves from "../assets/model-shelves.jpg";
import modelDesk from "../assets/model-desk.jpg";
import modelSofa from "../assets/model-sofa.jpg";

export function FeaturedModels() {
  const { t } = useI18n();

  const models = [
    { name: "Nordic Dining Set", category: t.chairs, image: modelDiningSet },
    { name: "Oslo Round Table", category: t.tables, image: modelRoundTable },
    { name: "Floating Shelves", category: t.shelves, image: modelShelves },
    { name: "Executive Desk", category: t.desks, image: modelDesk },
    { name: "Luxury Sofa", category: t.sofas, image: modelSofa },
  ];

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">{t.portfolio}</p>
          <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
            {t.featuredModels} <span className="text-gradient-green">{t.featuredModelsAccent}</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {models.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="hover-lift group overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  width={400}
                  height={400}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-heading text-sm font-semibold text-foreground">{m.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{m.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
