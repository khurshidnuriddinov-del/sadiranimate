import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useI18n } from "../lib/i18n";

import modelDiningSet from "../assets/model-dining-set.jpg";
import modelRoundTable from "../assets/model-round-table.jpg";
import modelShelves from "../assets/model-shelves.jpg";
import modelSofa from "../assets/model-sofa.jpg";
import modelDesk from "../assets/model-desk.jpg";
import modelBedroom from "../assets/model-bedroom.jpg";
import modelGamingChair from "../assets/model-gaming-chair.jpg";
import heroChair from "../assets/hero-chair-wireframe.jpg";

export const Route = createFileRoute("/models")({
  head: () => ({
    meta: [
      { title: "Portfolio — Sadir Animation" },
      { name: "description", content: "Browse our 3D furniture model portfolio." },
      { property: "og:title", content: "Portfolio — Sadir Animation" },
      { property: "og:description", content: "High-quality 3D furniture models." },
    ],
  }),
  component: ModelsPage,
});

const modelData = [
  { name: "Nordic Dining Set", catKey: "chairs" as const, desc: "Scandinavian wooden dining chairs and table — clean lines, natural wood finish.", image: modelDiningSet },
  { name: "Oslo Round Table", catKey: "tables" as const, desc: "Modern round table with leather chairs — warm pedestal base design.", image: modelRoundTable },
  { name: "Floating Shelves", catKey: "shelves" as const, desc: "Minimalist wall-mounted shelves with warm wood tones.", image: modelShelves },
  { name: "Luxury Sofa", catKey: "sofas" as const, desc: "Premium cream sofa with plush cushions and elegant silhouette.", image: modelSofa },
  { name: "Executive Desk", catKey: "desks" as const, desc: "Professional walnut desk with clean modern styling.", image: modelDesk },
  { name: "Modern Bedroom", catKey: "bedroom" as const, desc: "Walnut bed frame with warm textiles and cozy atmosphere.", image: modelBedroom },
  { name: "Gaming Chair Pro", catKey: "chairs" as const, desc: "Ergonomic dark leather gaming chair with full adjustability.", image: modelGamingChair },
  { name: "Wireframe Chair", catKey: "chairs" as const, desc: "3D wireframe model showcase — our modeling process in action.", image: heroChair },
];

const catKeys = ["all", "chairs", "tables", "shelves", "sofas", "desks", "bedroom"] as const;

function ModelsPage() {
  const [active, setActive] = useState<string>("all");
  const { t } = useI18n();

  const catLabels: Record<string, string> = {
    all: t.all, chairs: t.chairs, tables: t.tables, shelves: t.shelves,
    sofas: t.sofas, desks: t.desks, bedroom: t.bedroom,
  };

  const filtered = active === "all" ? modelData : modelData.filter((m) => m.catKey === active);

  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">{t.portfolio}</p>
            <h1 className="font-heading text-4xl font-bold text-foreground md:text-6xl">
              {t.ourFurniture} <span className="text-gradient-green">{t.ourFurnitureAccent}</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{t.modelsDesc}</p>
          </motion.div>

          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {catKeys.map((key) => (
              <button
                key={key}
                onClick={() => setActive(key)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  active === key
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-card border border-border text-muted-foreground hover:bg-accent"
                }`}
              >
                {catLabels[key]}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {filtered.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="hover-lift group relative overflow-hidden rounded-2xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={m.image} alt={m.name} loading="lazy" width={800} height={600} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-6">
                  <span className="mb-2 inline-block rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                    {catLabels[m.catKey]}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-white">{m.name}</h3>
                  <p className="mt-1 text-sm text-white/75">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
