import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Box, Film, Lock } from "lucide-react";

export const Route = createFileRoute("/workplace")({
  head: () => ({
    meta: [
      { title: "Workplace — Sadir Animation" },
      { name: "description", content: "Interactive creative tools for 3D modeling and animation." },
      { property: "og:title", content: "Workplace — Sadir Animation" },
      { property: "og:description", content: "Create 3D models and animations in your browser." },
    ],
  }),
  component: WorkplacePage,
});

const tools = [
  {
    icon: Box,
    title: "3D Modeling Workplace",
    desc: "Build simple furniture models with our web-based 3D tool. Create cubes, cylinders, planes, and spheres. Transform with move, rotate, and scale tools.",
    features: ["3D viewport", "Object creation", "Transform tools", "Material colors", "Export OBJ/GLTF"],
    status: "coming-soon" as const,
  },
  {
    icon: Film,
    title: "Animation Workplace",
    desc: "Create short animations with timeline editing and keyframe controls. Animate object movement and camera paths.",
    features: ["Timeline editor", "Keyframe animation", "Object animation", "Camera movement", "Preview playback"],
    status: "coming-soon" as const,
  },
];

function WorkplacePage() {
  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-14 text-center"
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">Creative Tools</p>
            <h1 className="font-heading text-4xl font-bold text-foreground md:text-5xl">Workplace</h1>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Interactive creative tools directly in your browser. Start with 20 free sessions.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="relative overflow-hidden rounded-2xl border border-border bg-card p-8"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <tool.icon size={26} />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground">{tool.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{tool.desc}</p>

                <ul className="mt-5 space-y-2">
                  {tool.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-3 rounded-xl bg-surface px-5 py-4">
                  <Lock size={16} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">Coming Soon — 20 Free Trial Sessions</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
