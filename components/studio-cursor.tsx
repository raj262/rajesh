"use client";

import { gsap } from "@/lib/gsap";
import { useEffect, useRef, useState } from "react";

export function StudioCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    document.documentElement.classList.add("has-studio-cursor");
    setEnabled(true);

    return () => {
      document.documentElement.classList.remove("has-studio-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mark = dot.current;
    const halo = ring.current;
    const lag = reduce ? 0 : 0.55;

    gsap.set([mark, halo], { xPercent: -50, yPercent: -50, x: -80, y: -80 });
    const xTo = gsap.quickTo(halo, "x", { duration: lag, ease: "power3.out" });
    const yTo = gsap.quickTo(halo, "y", { duration: lag, ease: "power3.out" });
    const scaleXTo = gsap.quickTo(halo, "scaleX", { duration: reduce ? 0 : 0.35, ease: "power3.out" });
    const scaleYTo = gsap.quickTo(halo, "scaleY", { duration: reduce ? 0 : 0.35, ease: "power3.out" });

    const paint = (event: PointerEvent) => {
      const x = event.clientX;
      const y = event.clientY;
      gsap.set(mark, { x, y });
      xTo(x);
      yTo(y);

      const target = event.target instanceof Element ? event.target : null;
      const field = target?.closest("input, textarea, select");
      const hot = Boolean(target?.closest("a, button, summary, label")) && !field;

      mark.classList.toggle("is-on", !field);
      halo.classList.toggle("is-on", !field);
      mark.classList.toggle("is-hidden", Boolean(field));
      halo.classList.toggle("is-hidden", Boolean(field));
      mark.classList.toggle("is-hot", hot);
      halo.classList.toggle("is-hot", hot);
      const next = hot ? 1.65 : 1;
      scaleXTo(next);
      scaleYTo(next);
    };

    const hide = () => {
      mark.classList.remove("is-on");
      halo.classList.remove("is-on");
    };

    window.addEventListener("pointermove", paint);
    document.documentElement.addEventListener("pointerleave", hide);

    return () => {
      window.removeEventListener("pointermove", paint);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={ring} className="studio-ring" aria-hidden />
      <div ref={dot} className="studio-cursor" aria-hidden>
        <span className="axis-x" />
        <span className="axis-y" />
        <span className="mark" />
      </div>
    </>
  );
}
