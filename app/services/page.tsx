import { PricingBlock, ProcessBlock } from "@/components/blocks";
import { Header } from "@/components/header";
import { Pill } from "@/components/pill";
import { ServicesList } from "@/components/services-list";
import { Closing, Footer, Testimonial } from "@/components/site-chrome";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Services — Rajesh" };

export default function ServicesPage() {
  return (
    <div id="top">
      <Header />
      <main id="content">
        <section className="mx-auto max-w-[1180px] px-6 pt-16 pb-8">
          <p className="text-[12px] uppercase tracking-[0.22em] text-muted">(03) — Services</p>
          <p className="mt-4 text-[15px]">Brand · Web · Motion · Direction</p>
          <h1 className="mt-6 text-[clamp(56px,10vw,104px)] font-medium leading-[0.9] tracking-[-0.05em]">
            Services <span className="text-muted">(04)</span>
          </h1>
          <p className="mt-8 max-w-2xl text-[18px] font-normal leading-relaxed">
            Four disciplines, one person. Pick a single service or combine them into a complete launch: identity, website and motion that all speak the same language.
          </p>
        </section>
        <section className="mx-auto max-w-[1180px] px-6 py-10">
          <p className="text-[12px] uppercase tracking-[0.22em] text-muted">03 — Services</p>
          <p className="mt-4 max-w-xl text-[16px] font-normal text-muted">
            Four crafts, one person from brief to launch. Tap a service to see what’s included.
          </p>
          <div className="mt-10">
            <ServicesList />
          </div>
          <p className="mt-8 text-[15px] text-muted">Not sure which you need? Most projects combine two or three.</p>
          <div className="mt-6">
            <Pill href="/contact">Start a project</Pill>
          </div>
        </section>
        <PricingBlock />
        <ProcessBlock />
        <Testimonial />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
