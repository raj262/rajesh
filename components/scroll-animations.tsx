"use client";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useLayoutEffect } from "react";

export function ScrollAnimations() {
  useLayoutEffect(() => {
    const motion = gsap.matchMedia();

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal-fade]").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            clearProps: "opacity",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        const delay = Number(element.dataset.revealDelay ?? 0);
        gsap.fromTo(
          element,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
        gsap.fromTo(
          items,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 84%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-scroll-zoom]").forEach((photo) => {
        gsap.fromTo(
          photo,
          { scale: 1.2 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: photo,
              start: "top bottom",
              end: "center center",
              scrub: true,
            },
          },
        );
      });

      const line = document.querySelector<HTMLElement>("[data-process-line]");
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: line,
              start: "top 78%",
              end: "bottom 60%",
              scrub: 0.45,
            },
          },
        );
      }
    });

    const onScroll = () => {
      ScrollTrigger.update();
      gsap.ticker.wake();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      window.removeEventListener("scroll", onScroll);
      motion.revert();
    };
  }, []);

  return null;
}
