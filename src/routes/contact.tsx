import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Phone, Send } from "lucide-react";
import founderPhoto from "../assets/sadriddin-akramov.png";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Sadir Animation" },
      { name: "description", content: "Get in touch with Sadriddin Akramov, founder of Sadir Animation." },
      { property: "og:title", content: "Contact — Sadir Animation" },
      { property: "og:description", content: "Reach out for 3D modeling, animation, and video production." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-14 text-center"
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Get In Touch</p>
            <h1 className="font-heading text-4xl font-bold text-foreground md:text-5xl">Contact Us</h1>
          </motion.div>

          <div className="grid gap-10 md:grid-cols-2">
            {/* Founder Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl border border-border bg-card p-8"
            >
              <div className="mb-6 h-24 w-24 overflow-hidden rounded-2xl">
                <img src={founderPhoto} alt="Sadriddin Akramov" className="h-full w-full object-cover" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground">Sadriddin Akramov</h3>
              <p className="mt-1 text-sm font-medium text-primary">Founder of Sadir Animation</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Sadriddin Akramov has more than 15 years of experience in 3D modeling, animation, and
                video production. He has worked on professional projects including collaborations with
                companies in the United States. He is also an experienced tutor in 3D modeling and animation.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href="tel:+998914485530"
                  className="flex items-center gap-3 rounded-xl bg-surface px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                >
                  <Phone size={18} className="text-primary" />
                  +998 91 448 55 30
                </a>
                <a
                  href="https://t.me/AkramovVFX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:shadow-lg hover:shadow-primary/20"
                >
                  <Send size={18} />
                  @AkramovVFX on Telegram
                </a>
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-6"
            >
              <div className="rounded-2xl border border-border bg-card p-8">
                <h4 className="font-heading text-lg font-semibold text-foreground">Studio Location</h4>
                <p className="mt-2 text-sm text-muted-foreground">Based in Uzbekistan, serving clients worldwide.</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-8">
                <h4 className="font-heading text-lg font-semibold text-foreground">Working Hours</h4>
                <p className="mt-2 text-sm text-muted-foreground">Monday – Saturday, 9:00 AM – 6:00 PM (UTC+5)</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-8">
                <h4 className="font-heading text-lg font-semibold text-foreground">Response Time</h4>
                <p className="mt-2 text-sm text-muted-foreground">We typically respond within 24 hours.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
