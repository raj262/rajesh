import { ProcessBlock, PricingBlock, StudioTicker } from "@/components/blocks";
import { FitWordmark } from "@/components/fit-wordmark";
import { Header } from "@/components/header";
import { HeroReel, Preloader } from "@/components/hero-motion";
import { Pill } from "@/components/pill";
import { ProjectGrid } from "@/components/project-grid";
import { ScrollAnimations } from "@/components/scroll-animations";
import { ServicesList } from "@/components/services-list";
import { Closing, Footer } from "@/components/site-chrome";
import { SplitHeading } from "@/components/split-heading";
import { quote } from "@/lib/aurek";

export default function HomePage() {
  return (
    <div id="top">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <Preloader />
      <ScrollAnimations />
      <Header />
      <main id="content">
        <section className="pt-[7.5rem]">
          <div className="mx-auto max-w-[1376px] px-8">
            <FitWordmark text="Rajesh" delay={0.9} />
            <div className="mt-2 grid items-end gap-x-8 gap-y-8 border-t border-line pt-6 md:grid-cols-[420px_1fr_auto]">
              <p data-reveal className="max-w-[420px] text-[22px] leading-[1.25] font-normal tracking-[-0.01em]">
                Independent designer crafting brands, websites and motion for founders and studios who care about the details.
              </p>
              <div
                data-reveal
                data-reveal-delay="0.08"
                className="text-[12px] leading-relaxed font-medium tracking-[0.08em] text-[#7a7a7a] uppercase md:justify-self-center"
              >
                <p>Based in India</p>
                <p className="mt-1 text-ink">Working worldwide</p>
              </div>
              <div data-reveal data-reveal-delay="0.16" className="flex flex-col items-start gap-3 md:items-end">
                <p className="flex items-center gap-2 text-[12px] font-medium tracking-[0.08em] text-ink uppercase">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  Available from January 2027
                </p>
                <Pill href="/work">View projects</Pill>
              </div>
            </div>
          </div>
          <div className="mt-8 px-2 sm:px-3">
            <HeroReel />
          </div>
        </section>

        <section className="mx-auto max-w-[1376px] px-8 py-28">
          <div className="grid items-start gap-10 md:grid-cols-[220px_minmax(0,1fr)] md:gap-16">
            <div>
              <p className="text-[12px] uppercase tracking-[0.18em] text-muted">01 — About</p>
              <div className="mt-10 overflow-hidden">
                <img
                  data-scroll-zoom
                  src="/media/about.jpg"
                  alt="Portrait from the studio"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-muted">Studio — India, 2026</p>
            </div>
            <div data-reveal>
              <h2 className="max-w-[56rem] text-[40px] leading-[1.05] font-normal tracking-[-0.03em]">
                Hi, I’m Rajesh — an independent designer helping founders and studios build brands, websites and motion that
                people actually remember. Ten years in, one rule: it has to feel as good as it looks.
              </h2>
              <div className="mt-8">
                <Pill href="/contact">Start a project</Pill>
              </div>
              <dl className="mt-12 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
                <Stat value="10" mark="+" label="Years in practice" />
                <Stat value="140" mark="+" label="Projects delivered" />
                <Stat value="98" mark="%" label="Clients who return" />
              </dl>
            </div>
          </div>
        </section>

        <StudioTicker />

        <section className="mx-auto max-w-[1376px] px-8 py-24">
          <div className="grid items-end gap-8 border-b border-line pb-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-[12px] uppercase tracking-[0.22em] text-muted">03 — Services</p>
              <p className="mt-4 max-w-sm text-[16px] font-normal text-muted">
                Four crafts, one person from brief to launch. Tap a service to see what’s included.
              </p>
            </div>
            <SplitHeading
              scroll
              text="Services (04)"
              className="text-[clamp(56px,9vw,128px)] leading-none font-normal tracking-[-0.055em] md:text-right"
            />
          </div>
          <div className="mt-2">
            <ServicesList />
          </div>
          <p className="mt-10 text-[15px] text-muted">Not sure which you need? Most projects combine two or three.</p>
          <div className="mt-6">
            <Pill href="/contact">Start a project</Pill>
          </div>
        </section>

        <section data-nav="light" className="bg-ink py-24 text-white">
          <div className="mx-auto max-w-[1376px] px-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-[12px] uppercase tracking-[0.22em] text-white/50">04 — Selected work 2019 — 2026</p>
                <SplitHeading
                  scroll
                  text="Projects (06)"
                  className="mt-4 text-[clamp(64px,10vw,120px)] leading-none font-normal tracking-[-0.055em] text-white"
                />
              </div>
              <p className="max-w-xs text-[14px] text-white/55">Open a project for the full case study</p>
            </div>
            <div className="mt-14">
              <ProjectGrid />
            </div>
            <p className="mt-12 text-[12px] uppercase tracking-[0.16em] text-white/45">06 projects · 2024 — 2026</p>
          </div>
        </section>

        <ProcessBlock />
        <PricingBlock />

        <section className="mx-auto grid max-w-[1376px] items-center gap-14 px-8 py-28 md:grid-cols-[280px_1fr]">
          <div data-reveal className="overflow-hidden">
            <img
              data-scroll-zoom
              src="/media/daniel.jpg"
              alt="Portrait of Daniel Okafor"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div data-reveal>
            <p className="text-[12px] uppercase tracking-[0.22em] text-muted">06 — Testimonial</p>
            <blockquote className="mt-6">
              <p className="text-[clamp(28px,3.4vw,40px)] leading-[1.25] font-normal tracking-[-0.02em]">“{quote.text}”</p>
              <footer className="mt-8 text-[12px] uppercase tracking-[0.16em]">
                <p>{quote.name}</p>
                <p className="mt-2 text-muted">{quote.role}</p>
              </footer>
            </blockquote>
          </div>
        </section>
        <Closing />
      </main>
      <Footer />
    </div>
  );
}

function Stat({ value, mark, label }: { value: string; mark: string; label: string }) {
  return (
    <div>
      <dt className="text-[64px] leading-none font-normal tracking-[-0.045em] text-ink">
        {value}
        <span className="text-accent">{mark}</span>
      </dt>
      <dd className="mt-3 text-[11px] tracking-[0.14em] text-muted uppercase">{label}</dd>
    </div>
  );
}
