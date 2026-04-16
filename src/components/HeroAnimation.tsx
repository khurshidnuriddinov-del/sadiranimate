import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroChair from "../assets/hero-chair-wireframe.jpg";

const categories = [
  { label: "3D FURNITURE", active: false },
  { label: "CARTOON ANIMATION", active: false },
  { label: "VIDEO CUTS", active: false },
  { label: "OUR PROCESS", active: true },
];

export function HeroAnimation() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Warm background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.92_0.04_65)] via-[oklch(0.88_0.06_55)] to-[oklch(0.85_0.07_50)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-6 lg:grid-cols-2">
        {/* Left content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Our Process</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-heading text-5xl font-bold leading-[1.1] tracking-tight md:text-7xl lg:text-8xl"
          >
            <span className="text-foreground">From Sketch</span>
            <br />
            <span className="text-foreground">To </span>
            <span className="text-gradient">Screen</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            Watch concepts evolve from wireframes to polished renders — our creative process delivers at every stage.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="/menu"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/35"
            >
              Explore Services
              <ArrowRight size={16} />
            </a>
            <a
              href="/models"
              className="inline-flex items-center justify-center rounded-full border-2 border-foreground/20 bg-transparent px-8 py-4 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/5"
            >
              View Portfolio
            </a>
          </motion.div>
        </div>

        {/* Right — Hero Chair Image */}
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
          className="hidden lg:block"
        >
          <img
            src={heroChair}
            alt="3D wireframe chair model"
            width={640}
            height={480}
            className="w-full rounded-3xl"
          />
        </motion.div>
      </div>

      {/* Bottom category bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-0 right-0 z-10"
      >
        <div className="mx-auto flex max-w-3xl items-center justify-center gap-8">
          {categories.map((cat) => (
            <div key={cat.label} className="flex flex-col items-center gap-2">
              <span className={`text-xs font-medium tracking-widest ${cat.active ? "text-foreground" : "text-muted-foreground"}`}>
                {cat.label}
              </span>
              <div className={`h-1 w-12 rounded-full ${cat.active ? "bg-primary" : "bg-foreground/15"}`} />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
