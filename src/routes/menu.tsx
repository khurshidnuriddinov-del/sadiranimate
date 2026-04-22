import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Box, Film, Phone, Send, Video } from "lucide-react";
import { useI18n } from "../lib/i18n";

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

function MenuPage() {
  const { t } = useI18n();
  const [formData, setFormData] = useState({ name: "", email: "", description: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", description: "" });
  };

  const serviceCategories = [
    { icon: Box, title: t.order3d, examples: [t.chairModeling, t.tableModeling, t.shelfModeling, t.customFurniture] },
    { icon: Film, title: t.orderAnim, examples: [t.cartoonAnim, t.productAnim, t.explainerAnim, t.gameAnim] },
    { icon: Video, title: t.videoProd, examples: [t.videoEditing, t.motionGraphics, t.promoVideos] },
  ];

  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-14 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">{t.servicesLabel}</p>
            <h1 className="font-heading text-4xl font-bold text-foreground md:text-5xl">{t.ourMenu}</h1>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{t.menuDesc}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="tel:+998914485530"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                <Phone size={16} className="text-primary" />
                {t.callStudio}
              </a>
              <a
                href="https://t.me/AkramovVFX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:shadow-lg hover:shadow-primary/30"
              >
                <Send size={16} />
                {t.telegramChat}
              </a>
            </div>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-3">
            {serviceCategories.map((cat, i) => (
              <motion.div key={cat.title} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-2xl border border-border bg-card p-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <cat.icon size={22} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">{cat.title}</h3>
                <ul className="mt-4 space-y-2">
                  {cat.examples.map((ex) => (
                    <li key={ex} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {ex}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mx-auto mt-16 max-w-2xl rounded-2xl border border-border bg-card p-8">
            <h3 className="font-heading text-xl font-semibold text-foreground">{t.requestQuote}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{t.requestQuoteDesc}</p>

            {submitted ? (
              <div className="mt-6 rounded-xl bg-primary/10 p-6 text-center">
                <p className="font-semibold text-primary">{t.thankYou}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input type="text" placeholder={t.yourName} required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                <input type="email" placeholder={t.emailAddress} required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                <textarea placeholder={t.describeProject} required rows={4} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:shadow-xl">
                  <Send size={16} /> {t.sendRequest}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
