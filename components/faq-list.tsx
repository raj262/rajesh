"use client";

import { faqs } from "@/lib/content";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

export function FaqList() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(0);

  return (
    <ul className="border-b border-line">
      {faqs.map((item, index) => {
        const active = open === index;
        return (
          <li key={item.question} className="border-t border-line">
            <button
              type="button"
              aria-expanded={active}
              onClick={() => setOpen(active ? -1 : index)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left text-[18px] font-medium"
            >
              {item.question}
              <span aria-hidden className="text-muted">
                {active ? "–" : "+"}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {active ? (
                <motion.p
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.25 }}
                  className="max-w-2xl overflow-hidden pb-6 text-[16px] font-normal leading-relaxed text-muted"
                >
                  {item.answer}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
