import { LetterRoll } from "@/components/letter-roll";
import type { ReactNode } from "react";

export function Pill({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex h-12 items-center rounded-full py-1.5 pr-1.5 pl-5 text-[15px] font-medium transition duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
        light
          ? "bg-white text-ink hover:bg-accent"
          : "bg-ink text-white hover:bg-accent hover:text-ink"
      }`}
    >
      {typeof children === "string" ? <LetterRoll text={children} /> : children}
      <span
        aria-hidden
        className={`ml-3 grid h-8 w-8 place-items-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${
          light ? "bg-ink text-white" : "bg-white text-ink"
        }`}
      >
        ↗
      </span>
    </a>
  );
}
