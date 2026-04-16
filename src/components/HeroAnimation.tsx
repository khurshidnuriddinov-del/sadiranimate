import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useI18n } from "../lib/i18n";

import heroFurniture from "../assets/hero-furniture.jpg";
import heroCartoon from "../assets/hero-cartoon.jpg";
import heroVideo from "../assets/hero-video.jpg";
import heroProcess from "../assets/hero-process.jpg";

const slideImages = [heroFurniture, heroCartoon, heroVideo, heroProcess];

export function HeroAnimation() {
  const { t } = useI18n();
  const [active, setActive] = useState(0);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % 4);
  }, []);

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next]);

  const slide = t.heroSlides[active];

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background images with crossfade */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <img
            src={slideImages[active]}
            alt=""
            className="h-full w-full object-cover"
            width={1280}
            height={960}
          />
          {/* Overlay gradient for readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/50 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="max-w-2xl">
          {/* Badge */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`badge-${active}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">{slide.badge}</span>
            </motion.div>
          </AnimatePresence>

          {/* Title */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={`title-${active}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl font-bold leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl"
            >
              {slide.title1}
              <br />
              {active === 3 ? (
                <span className="text-gradient">{slide.title2}</span>
              ) : (
                <span>{slide.title2}</span>
              )}
            </motion.h1>
          </AnimatePresence>

          {/* Description */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`desc-${active}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              {slide.desc}
            </motion.p>
          </AnimatePresence>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/35"
            >
              {t.exploreServices}
              <ArrowRight size={16} />
            </a>
            <a
              href="/models"
              className="inline-flex items-center justify-center rounded-full border-2 border-foreground/20 bg-white/60 px-8 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-white/80"
            >
              {t.viewPortfolio}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom category tabs */}
      <div className="absolute bottom-8 left-0 right-0 z-10">
        <div className="mx-auto flex max-w-3xl items-center justify-center gap-6 md:gap-8">
          {t.heroCats.map((cat: string, i: number) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="flex flex-col items-center gap-2"
            >
              <span
                className={`text-[10px] font-medium tracking-widest transition-colors md:text-xs ${
                  active === i ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {cat}
              </span>
              <div
                className={`h-1 w-10 rounded-full transition-colors md:w-14 ${
                  active === i ? "bg-primary" : "bg-foreground/15"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
