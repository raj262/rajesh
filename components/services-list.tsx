"use client";

import { services } from "@/lib/aurek";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

export function ServicesList() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(0);

  return (
    <ul className="border-t border-line">
      {services.map((service, index) => {
        const active = open === index;
        return (
          <li key={service.index} className="border-b border-line">
            <button
              type="button"
              aria-expanded={active}
              onClick={() => setOpen(active ? -1 : index)}
              className="grid w-full grid-cols-[48px_minmax(0,1fr)_auto] items-baseline gap-4 py-7 text-left sm:gap-8"
            >
              <span className="text-[14px] text-muted">{service.index}</span>
              <span className="text-[clamp(36px,5vw,64px)] leading-none font-normal tracking-[-0.045em]">
                {service.title}
              </span>
              <span className="hidden text-right text-[11px] uppercase tracking-[0.16em] text-muted sm:block">
                {service.tags}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {active ? (
                <motion.div
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.35, ease: [0.76, 0, 0.24, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid items-start gap-8 pb-10 pl-0 sm:grid-cols-[440px_minmax(0,1fr)] sm:gap-12 sm:pl-[64px]">
                    <img
                      src={service.image}
                      alt=""
                      className="aspect-[11/7.5] w-full rounded-[6px] object-cover"
                    />
                    <div className="max-w-md pt-1">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-muted sm:hidden">{service.tags}</p>
                      <p className="mt-3 text-[16px] leading-relaxed font-normal text-ink/70 sm:mt-0">{service.text}</p>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
