"use client";

import { gsap } from "@/lib/gsap";
import { useLayoutEffect, useRef } from "react";

export function Wordmark() {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(
      node,
      { y: 48, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out" },
    );
    gsap.ticker.wake();

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <h1
      ref={ref}
      className="text-[clamp(72px,18vw,176px)] font-medium leading-[0.84] tracking-[-0.05em]"
    >
      Rajesh
    </h1>
  );
}
