import { StudioTicker } from "@/components/blocks";
import { Header } from "@/components/header";
import { Pill } from "@/components/pill";
import { Closing, Footer, Testimonial } from "@/components/site-chrome";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About — Rajesh" };

export default function AboutPage() {
  return (
    <div id="top">
      <Header />
      <main id="content">
        <section className="mx-auto max-w-[1180px] px-6 pt-16 pb-8">
          <p className="text-[12px] uppercase tracking-[0.22em] text-muted">(01) — About</p>
          <p className="mt-4 text-[15px]">Rajesh® — Independent practice</p>
          <h1 className="mt-6 text-[clamp(56px,10vw,104px)] font-medium leading-[0.9] tracking-[-0.05em]">
            About <span className="text-muted">(Me)</span>
          </h1>
          <p className="mt-8 max-w-2xl text-[18px] font-normal leading-relaxed">
            I’m a one-person studio working with founders, agencies and small teams on identities, websites and motion. Fewer projects, more attention, and a direct line to the person doing the work.
          </p>
        </section>
        <section className="mx-auto max-w-[1180px] px-6 py-16">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="text-[12px] uppercase tracking-[0.22em] text-muted">01 — About</p>
            <p className="text-[12px] uppercase tracking-[0.22em] text-muted">Studio — India, 2026</p>
          </div>
          <h2 className="mt-8 max-w-4xl text-[clamp(28px,4vw,40px)] font-medium leading-[1.2] tracking-tight">
            Hi, I’m Rajesh — an independent designer helping founders and studios build brands, websites and motion that people actually remember. Ten years in, one rule: it has to feel as good as it looks.
          </h2>
          <div className="mt-8">
            <Pill href="/contact">Start a project</Pill>
          </div>
          <dl className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
            <div>
              <dt className="text-[clamp(40px,6vw,64px)] font-medium leading-none">10+</dt>
              <dd className="mt-3 text-[12px] uppercase tracking-[0.16em] text-muted">Years in practice</dd>
            </div>
            <div>
              <dt className="text-[clamp(40px,6vw,64px)] font-medium leading-none">140+</dt>
              <dd className="mt-3 text-[12px] uppercase tracking-[0.16em] text-muted">Projects delivered</dd>
            </div>
            <div>
              <dt className="text-[clamp(40px,6vw,64px)] font-medium leading-none">98%</dt>
              <dd className="mt-3 text-[12px] uppercase tracking-[0.16em] text-muted">Clients who return</dd>
            </div>
          </dl>
        </section>
        <StudioTicker />
        <Testimonial />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
