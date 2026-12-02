import { Header } from "@/components/header";
import { Pill } from "@/components/pill";
import { Footer } from "@/components/site-chrome";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Style Guide — Rajesh" };

const colours = [
  { name: "Paper", value: "#FFFFFF", className: "bg-white text-ink border border-line" },
  { name: "Surface", value: "#F3F3F3", className: "bg-sand text-ink" },
  { name: "Ink", value: "#0A0A0A", className: "bg-ink text-white" },
  { name: "Ink Muted", value: "#7A7A7A", className: "bg-[#7a7a7a] text-white" },
  { name: "Ink Faint", value: "#B3B3B3", className: "bg-faint text-ink" },
  { name: "Accent", value: "#FF4D1C", className: "bg-accent text-ink" },
  { name: "Text Inverse", value: "#FFFFFF", className: "bg-ink text-white" },
];

export default function StyleGuidePage() {
  return (
    <div id="top">
      <Header />
      <main id="content" className="mx-auto max-w-[1180px] px-6 pt-16 pb-24">
        <h1 className="text-[clamp(56px,10vw,96px)] font-medium leading-none tracking-[-0.05em]">
          Style <span className="text-muted">(Guide)</span>
        </h1>
        <p className="mt-6 max-w-xl text-[18px] font-normal text-muted">
          Colours, type and components used across Rajesh.
        </p>

        <h2 className="mt-16 text-[12px] uppercase tracking-[0.22em] text-muted">01 — Colours</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {colours.map((colour) => (
            <li key={colour.name} className={`rounded-[15px] p-6 ${colour.className}`}>
              <p className="text-[18px] font-medium">{colour.name}</p>
              <p className="mt-2 text-[12px] uppercase tracking-[0.16em] opacity-70">{colour.value}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 text-[12px] uppercase tracking-[0.22em] text-muted">02 — Typography</h2>
        <div className="mt-8 space-y-6">
          <p className="text-[clamp(64px,10vw,112px)] leading-none font-medium tracking-[-0.05em]">Rajesh</p>
          <p className="text-[clamp(32px,5vw,48px)] font-medium tracking-tight">Design that moves</p>
          <p className="text-[28px] font-medium">Halden Roasters</p>
          <p className="text-[22px]">Brand identity</p>
          <p className="max-w-md text-[16px] font-normal text-muted">
            Independent designer crafting brands, websites and motion.
          </p>
          <p className="text-[12px] uppercase tracking-[0.22em] text-muted">02 — In the studio</p>
        </div>

        <h2 className="mt-16 text-[12px] uppercase tracking-[0.22em] text-muted">03 — Buttons</h2>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Pill href="/contact">Start a project</Pill>
          <div className="rounded-full bg-ink p-2">
            <Pill href="/work" light>
              View projects
            </Pill>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
