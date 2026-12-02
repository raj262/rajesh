"use client";

import { gsap } from "@/lib/gsap";
import { useLayoutEffect, useRef } from "react";

export function FitWordmark({ text, delay = 0 }: { text: string; delay?: number }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const heading = textRef.current;
    if (!wrap || !heading) return;

    const fit = () => {
      const probe = document.createElement("span");
      probe.textContent = text;
      probe.style.cssText =
        'position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap;pointer-events:none;font-family:"Inter Display",sans-serif;font-weight:400;letter-spacing:-0.06em;font-size:100px;';
      wrap.appendChild(probe);
      const base = Math.max(probe.scrollWidth, 1);
      probe.remove();
      const target = wrap.clientWidth;
      const next = Math.max(72, Math.floor((100 * target) / base));
      heading.style.fontSize = `${next}px`;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    document.fonts?.ready.then(fit);

    const letters = heading.querySelectorAll<HTMLElement>("[data-letter]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || letters.length === 0) {
      gsap.set(letters, { yPercent: 0 });
      return () => ro.disconnect();
    }

    gsap.set(letters, { yPercent: 120 });
    const tween = gsap.to(letters, {
      yPercent: 0,
      duration: 1.05,
      delay,
      stagger: 0.045,
      ease: "power4.out",
    });
    gsap.ticker.wake();

    return () => {
      ro.disconnect();
      tween.kill();
    };
  }, [delay, text]);

  return (
    <div ref={wrapRef} className="w-full">
      <h1
        ref={textRef}
        className="m-0 whitespace-nowrap font-normal tracking-[-0.06em]"
        style={{
          fontFamily: '"Inter Display", sans-serif',
          fontSize: "min(22vw, 420px)",
          lineHeight: 0.78,
          paddingBottom: "0.1em",
        }}
      >
        {text.split("").map((character, index) => (
          <span
            key={`${character}-${index}`}
            className="inline-block overflow-hidden pb-[0.14em] align-bottom leading-[0.78]"
          >
            <span data-letter className="inline-block will-change-transform">
              {character === " " ? "\u00A0" : character}
            </span>
          </span>
        ))}
      </h1>
    </div>
  );
}
