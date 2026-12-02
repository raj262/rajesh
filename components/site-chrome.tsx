import { Pill } from "@/components/pill";
import { LetterRoll } from "@/components/letter-roll";
import { nav, quote, socials, studio, templateLinks } from "@/lib/aurek";
import Link from "next/link";

export function Testimonial() {
  return (
    <section className="mx-auto max-w-[1180px] px-6 py-24">
      <p className="text-[12px] uppercase tracking-[0.22em] text-muted">06 — Testimonial</p>
      <blockquote className="mt-8">
        <p className="max-w-4xl text-[clamp(28px,4vw,40px)] font-medium leading-[1.2] tracking-tight">
          “{quote.text}”
        </p>
        <footer className="mt-8 text-[12px] uppercase tracking-[0.18em]">
          <p>{quote.name}</p>
          <p className="mt-2 text-muted">{quote.role}</p>
        </footer>
      </blockquote>
    </section>
  );
}

export function Closing() {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div className="contact-glow" aria-hidden />
      <div className="relative mx-auto max-w-[1180px] px-6 py-24">
        <p className="text-[12px] uppercase tracking-[0.22em] text-muted">
          07 — Contact · Now booking Q1 2027
        </p>
        <h2 className="mt-6 max-w-4xl text-[clamp(40px,7vw,80px)] font-medium leading-[0.95] tracking-[-0.045em]">
          Great design is about how it makes people feel.
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Pill href="/contact">Start a project</Pill>
          <a href={`mailto:${studio.email}`} className="text-[12px] uppercase tracking-[0.18em] hover:text-accent">
            {studio.email}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-[15px] font-medium">Rajesh®</p>
          <p className="mt-4 max-w-xs text-[15px] font-normal leading-relaxed text-muted">
            Independent design practice for brands, interfaces and moving images. India-based, working worldwide.
          </p>
        </div>
        <div>
          <p className="text-[12px] uppercase tracking-[0.18em] text-muted">Navigation</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            {nav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent">
                  <LetterRoll text={link.label} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[12px] uppercase tracking-[0.18em] text-muted">Social</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            {socials.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:text-accent">
                  <LetterRoll text={link.label} />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[12px] uppercase tracking-[0.18em] text-muted">Pages</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            {templateLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent">
                  <LetterRoll text={link.label} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[12px] uppercase tracking-[0.18em] text-muted">Contact</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            <li>
              <a href={`mailto:${studio.email}`} className="hover:text-accent">
                {studio.email}
              </a>
            </li>
            <li>
              <a href={studio.phoneHref} className="hover:text-accent">
                {studio.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={studio.map} className="hover:text-accent">
                {studio.city}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 border-t border-line px-6 py-6 text-[12px] uppercase tracking-[0.16em] text-muted">
        <p>©2026 Rajesh. All rights reserved.</p>
        <a href="#top" className="hover:text-ink">
          <LetterRoll text="Back to top ↑" />
        </a>
      </div>
    </footer>
  );
}
