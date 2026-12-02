"use client";

import { gsap } from "@/lib/gsap";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function Preloader() {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(reduce ? 100 : 0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setGone(true);
      return;
    }
    let frame = 0;
    const started = performance.now();
    const duration = 1800;
    const tick = (now: number) => {
      const next = Math.min(100, Math.round(((now - started) / duration) * 100));
      setValue(next);
      if (next < 100) frame = requestAnimationFrame(tick);
      else window.setTimeout(() => setGone(true), 220);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduce]);

  return (
    <AnimatePresence>
      {gone ? null : (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col bg-ink text-white"
          exit={{ yPercent: -100 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-start justify-between px-6 pt-6 text-[11px] tracking-[0.16em] uppercase">
            <p>Rajesh® — Portfolio</p>
            <p className="text-white/70">Loading portfolio</p>
          </div>
          <div className="mt-auto px-6 pb-8">
            <div className="mb-6 h-px w-full bg-white/15">
              <div className="h-px bg-accent" style={{ width: `${value}%` }} />
            </div>
            <p className="text-right text-[clamp(72px,12vw,140px)] leading-none font-normal tracking-[-0.06em]">
              {String(value).padStart(3, "0")}
              <span className="text-accent">%</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const frames = [
  { src: "/media/hero.jpg", alt: "Abstract blue and violet glass shapes" },
  { src: "/media/hero-2.jpg", alt: "Floating abstract shapes" },
  { src: "/media/hero-3.jpg", alt: "A colourful abstract field" },
];

export function HeroReel() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setIndex((current) => (current + 1) % frames.length), 2800);
    return () => window.clearInterval(id);
  }, [reduce]);

  useEffect(() => {
    const frame = document.querySelector<HTMLElement>("[data-hero-frame]");
    if (!frame) return;
    const photos = frame.querySelectorAll("img");
    if (photos.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(
      photos,
        { scale: 1.2 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: frame,
          start: "top bottom",
          end: "center center",
          scrub: true,
        },
      },
    );
    const grow = gsap.fromTo(
      frame,
      { borderRadius: 22, scale: 1 },
      {
        borderRadius: 0,
        scale: 1.02,
        ease: "none",
        scrollTrigger: {
          trigger: frame,
          start: "top 85%",
          end: "top 25%",
          scrub: true,
        },
      },
    );
    gsap.ticker.wake();
    return () => {
      tween.scrollTrigger?.kill();
      grow.scrollTrigger?.kill();
      tween.kill();
      grow.kill();
    };
  }, []);

  return (
    <div data-hero-frame className="relative aspect-[16/9] w-full overflow-hidden rounded-[22px] will-change-transform">
      {frames.map((frame, frameIndex) => (
        <img
          key={frame.src}
          data-hero-photo={frameIndex === index ? "" : undefined}
          src={frame.src}
          alt={frameIndex === index ? frame.alt : ""}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            frameIndex === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
