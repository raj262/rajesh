"use client";

import { gsap } from "@/lib/gsap";
import { useLayoutEffect, useRef } from "react";

export function SplitHeading({
  text,
  className,
  as: Tag = "h2",
  scroll = false,
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2";
  scroll?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const letters = root.querySelectorAll<HTMLElement>("[data-letter]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || letters.length === 0) {
      gsap.set(letters, { yPercent: 0 });
      return;
    }

    const tween = gsap.fromTo(
      letters,
      { yPercent: 120 },
      {
        yPercent: 0,
        duration: 0.9,
        delay,
        stagger: 0.035,
        ease: "power4.out",
        scrollTrigger: scroll
          ? {
              trigger: root,
              start: "top 86%",
              once: true,
            }
          : undefined,
      },
    );
    gsap.ticker.wake();

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, scroll, text]);

  return (
    <Tag ref={ref} className={className}>
      {text.split("").map((character, index) => (
        <span key={`${character}-${index}`} className="inline-block overflow-hidden align-bottom">
          <span data-letter className="inline-block">
            {character === " " ? "\u00A0" : character}
          </span>
        </span>
      ))}
    </Tag>
  );
}
