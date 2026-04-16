import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Box, Film, Lock, ArrowLeft } from "lucide-react";
import { useI18n } from "../lib/i18n";
import { ModelingWorkplace } from "../components/ModelingWorkplace";

export const Route = createFileRoute("/workplace")({
  head: () => ({
    meta: [
      { title: "Workplace — Sadir Animation" },
      { name: "description", content: "Interactive creative tools for 3D modeling and animation." },
      { property: "og:title", content: "Workplace — Sadir Animation" },
      { property: "og:description", content: "Create 3D models and animations in your browser." },
    ],
  }),
  ssr: false,
  component: WorkplacePage,
});

function WorkplacePage() {
  const { t } = useI18n();
  const [activeTool, setActiveTool] = useState<"none" | "modeling" | "animation">("none");

  if (activeTool === "modeling") {
    return (
      <div className="pt-16">
        {/* Minimal header bar */}
        <div className="fixed top-16 left-0 right-0 z-40 flex items-center gap-3 border-b border-border bg-card px-4 py-2">
          <button
            onClick={() => setActiveTool("none")}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          >
            <ArrowLeft size={16} />
            Back
          </button>
          <div className="h-5 w-px bg-border" />
          <h2 className="font-heading text-sm font-semibold text-foreground">{t.modeling3d}</h2>
        </div>
        <div className="pt-10">
          <ModelingWorkplace />
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-14 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">{t.creativeTools}</p>
            <h1 className="font-heading text-4xl font-bold text-foreground md:text-5xl">{t.workplace}</h1>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{t.workplaceDesc}</p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* 3D Modeling — Active */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-2xl border border-border bg-card p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Box size={26} />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground">{t.modeling3d}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.modeling3dDesc}</p>
              <ul className="mt-5 space-y-2">
                {["3D viewport", "Object creation", "Transform tools", "Material colors", "Export OBJ/GLTF"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setActiveTool("modeling")}
                className="mt-6 w-full rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:shadow-xl hover:shadow-primary/30"
              >
                Open 3D Workplace →
              </button>
            </motion.div>

            {/* Animation — Coming Soon */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="relative overflow-hidden rounded-2xl border border-border bg-card p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Film size={26} />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground">{t.animWorkplace}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.animWorkplaceDesc}</p>
              <ul className="mt-5 space-y-2">
                {["Timeline editor", "Keyframe animation", "Object animation", "Camera movement", "Preview playback"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-surface px-5 py-4">
                <Lock size={16} className="text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">{t.comingSoon}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
