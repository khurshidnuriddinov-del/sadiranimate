import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";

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

const categories = ["All", "Chairs", "Tables", "Shelves", "Other"];

const models = [
  { name: "Executive Chair", category: "Chairs", emoji: "🪑" },
  { name: "Gaming Chair", category: "Chairs", emoji: "🎮" },
  { name: "Dining Chair", category: "Chairs", emoji: "💺" },
  { name: "Conference Table", category: "Tables", emoji: "🪵" },
  { name: "Coffee Table", category: "Tables", emoji: "☕" },
  { name: "Study Desk", category: "Tables", emoji: "📝" },
  { name: "Floating Shelf", category: "Shelves", emoji: "📚" },
  { name: "Bookshelf", category: "Shelves", emoji: "📖" },
  { name: "TV Stand", category: "Other", emoji: "📺" },
  { name: "Cabinet", category: "Other", emoji: "🗄️" },
  { name: "Bed Frame", category: "Other", emoji: "🛏️" },
  { name: "Wardrobe", category: "Other", emoji: "👔" },
];

function ModelsPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? models : models.filter((m) => m.category === active);

  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 text-center"
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Portfolio</p>
            <h1 className="font-heading text-4xl font-bold text-foreground md:text-5xl">3D Models</h1>
          </motion.div>

          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  active === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:bg-accent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="hover-lift group rounded-2xl border border-border bg-card p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-2xl bg-surface text-5xl transition-transform group-hover:scale-110 group-hover:rotate-6">
                  {m.emoji}
                </div>
                <h3 className="font-heading text-sm font-semibold text-foreground">{m.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{m.category}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from "react";
