"use client";

import { gsap } from "@/lib/gsap";
import { useLayoutEffect, useRef } from "react";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
    timeline
      .fromTo("[data-hero='kicker']", { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55 })
      .fromTo(
        "[data-hero='line']",
        { yPercent: 115 },
        { yPercent: 0, duration: 1.05, stagger: 0.1 },
        "-=0.25",
      )
      .fromTo("[data-hero='band']", { yPercent: 100 }, { yPercent: 0, duration: 0.95 }, "-=0.62")
      .fromTo(
        "[data-hero='copy']",
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08 },
        "-=0.55",
      );

    gsap.ticker.wake();
    return () => {
      timeline.kill();
    };
  }, []);

  return (
    <section ref={root} aria-labelledby="hero-title">
      <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:pb-20 lg:pt-24">
        <div data-hero="kicker" className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 bg-red" aria-hidden />
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Designer & Art Director</p>
        </div>
        <h1
          id="hero-title"
          className="mt-6 max-w-[12ch] font-serif text-[clamp(3.4rem,10.4vw,8.6rem)] leading-[0.84] tracking-[-0.045em]"
        >
          <span className="block overflow-hidden pb-[0.12em]">
            <span data-hero="line" className="block">
              Designing
            </span>
          </span>
          <span className="mt-1 block overflow-hidden pb-[0.08em]">
            <span data-hero="line" className="block italic">
              what’s next.
            </span>
          </span>
        </h1>
      </div>
      <div className="overflow-hidden bg-ink text-paper">
        <div data-hero="band">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-10 sm:px-8 md:grid-cols-12 md:items-end lg:px-12 lg:py-14">
            <p data-hero="copy" className="font-serif text-2xl leading-snug tracking-tight sm:text-3xl md:col-span-7">
              I create thoughtful digital experiences, from first idea to final interaction, for brands ready to move
              forward.
            </p>
            <div data-hero="copy" className="flex flex-col gap-4 md:col-span-5 md:items-end">
              <p className="text-sm text-paper/70">Currently building bold ideas</p>
              <a href="#contact" className="inline-flex items-center gap-3 text-sm">
                <span className="pulse-dot relative h-2.5 w-2.5 rounded-full bg-red" aria-hidden />
                Available for select projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
