import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Box, Film, Video, Send } from "lucide-react";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Services — Sadir Animation" },
      { name: "description", content: "Order 3D models, animations, and video production services." },
      { property: "og:title", content: "Services — Sadir Animation" },
      { property: "og:description", content: "Order 3D models, animations, and video production." },
    ],
  }),
  component: MenuPage,
});

const serviceCategories = [
  {
    icon: Box,
    title: "Order 3D Models",
    examples: ["Chair modeling", "Table modeling", "Shelf modeling", "Custom furniture modeling"],
  },
  {
    icon: Film,
    title: "Order Animations",
    examples: ["Cartoon animation", "Product animation", "Explainer animation", "Game animation"],
  },
  {
    icon: Video,
    title: "Video Production",
    examples: ["Video editing", "Motion graphics", "Promotional videos"],
  },
];

function MenuPage() {
  const [formData, setFormData] = useState({ name: "", email: "", description: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", description: "" });
  };

  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-14 text-center"
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Services</p>
            <h1 className="font-heading text-4xl font-bold text-foreground md:text-5xl">Our Menu</h1>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Choose from our range of professional creative services.
            </p>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-3">
            {serviceCategories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-border bg-card p-8"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <cat.icon size={22} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">{cat.title}</h3>
                <ul className="mt-4 space-y-2">
                  {cat.examples.map((ex) => (
                    <li key={ex} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {ex}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Order Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mx-auto mt-16 max-w-2xl rounded-2xl border border-border bg-card p-8"
          >
            <h3 className="font-heading text-xl font-semibold text-foreground">Request a Quote</h3>
            <p className="mt-2 text-sm text-muted-foreground">Tell us about your project and we'll get back to you.</p>

            {submitted ? (
              <div className="mt-6 rounded-xl bg-primary/10 p-6 text-center">
                <p className="font-semibold text-primary">Thank you! We'll contact you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <textarea
                  placeholder="Describe your project..."
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:shadow-xl"
                >
                  <Send size={16} />
                  Send Request
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
