"use client";

import { projects, type Project } from "@/lib/content";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Pill } from "./pill";
import { Study } from "./studies";

export function Work() {
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState<Project>(projects[0]);

  return (
    <section id="work" className="bg-ink text-white">
      <div className="mx-auto max-w-[1180px] px-6 py-24">
        <p className="text-[12px] uppercase tracking-[0.22em] text-white/60">03 — Projects</p>
        <h2 className="mt-6 text-[clamp(40px,8vw,80px)] font-medium leading-none tracking-[-0.04em]">
          Projects <span className="text-white/45">({projects.length.toString().padStart(2, "0")})</span>
        </h2>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
          <ol className="border-t border-white/15">
            {projects.map((project) => {
              const selected = project.id === current.id;
              return (
                <li key={project.id} className="border-b border-white/15">
                  <motion.button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setCurrent(project)}
                    whileHover={reduce || selected ? undefined : { x: 6 }}
                    className="grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-6 text-left"
                  >
                    <span className="text-[12px] text-white/50">{project.index}</span>
                    <span>
                      <span className="block text-[clamp(22px,3vw,32px)] font-medium leading-none tracking-tight">
                        {project.title}
                      </span>
                      <span className="mt-2 block text-[14px] font-normal text-white/60">{project.discipline}</span>
                    </span>
                    <span className="text-[14px] text-white/50">{project.year}</span>
                  </motion.button>
                </li>
              );
            })}
          </ol>

          <div className="lg:sticky lg:top-28">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[15px] bg-black">
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.id}
                  className="absolute inset-0"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.45 }}
                >
                  <Study id={current.id} />
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="sr-only" aria-live="polite">
              Showing {current.title}, {current.discipline}, {current.year}. Visual study, not a screenshot.
            </p>
            <p className="mt-4 text-[12px] uppercase tracking-[0.18em] text-white/50">Visual study</p>
            <div className="mt-5">
              <Pill href="#contact" light>
                Start a similar project
              </Pill>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
