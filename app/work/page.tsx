import { Header } from "@/components/header";
import { ProjectGrid } from "@/components/project-grid";
import { Closing, Footer } from "@/components/site-chrome";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Work — Rajesh" };

export default function WorkPage() {
  return (
    <div id="top" className="bg-ink text-white">
      <Header />
      <main id="content" data-nav="light" className="px-4 pt-28 pb-20 sm:px-6">
        <div className="mx-auto max-w-[1140px]">
          <p className="text-[12px] uppercase tracking-[0.22em] text-white/50">04 — Selected work 2019 — 2026</p>
          <h1 className="mt-4 text-[clamp(64px,10vw,96px)] leading-none font-normal tracking-[-0.05em]">
            Projects (06)
          </h1>
          <div className="mt-12">
            <ProjectGrid />
          </div>
        </div>
      </main>
      <div className="bg-white text-ink">
        <Closing />
        <Footer />
      </div>
    </div>
  );
}
