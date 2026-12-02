import { ContactForm } from "@/components/contact-form";
import { Header } from "@/components/header";
import { Footer, Testimonial } from "@/components/site-chrome";
import { socials, studio } from "@/lib/aurek";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact — Rajesh" };

export default function ContactPage() {
  return (
    <div id="top">
      <Header />
      <main id="content">
        <section className="mx-auto max-w-[1180px] px-6 pt-16 pb-20">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="text-[12px] uppercase tracking-[0.22em] text-muted">(04) — Contact</p>
            <p className="text-[12px] uppercase tracking-[0.22em] text-muted">Replies within one working day</p>
          </div>
          <h1 className="mt-6 text-[clamp(64px,12vw,120px)] font-medium leading-[0.88] tracking-[-0.05em]">
            Let’s talk
          </h1>
          <p className="mt-8 max-w-xl text-[18px] font-normal leading-relaxed">
            Tell me a little about your project, timeline and budget. I read every message myself and reply with next steps, usually within a day.
          </p>
          <div className="mt-16 grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-8">
              <Info label="Email" href={`mailto:${studio.email}`} value={studio.email} />
              <Info label="Phone" href={studio.phoneHref} value={studio.phoneDisplay} />
              <Info label="Studio" href={studio.map} value={studio.address} />
              <div>
                <p className="text-[12px] uppercase tracking-[0.18em] text-muted">Elsewhere</p>
                <ul className="mt-3 space-y-2 text-[15px]">
                  {socials
                    .filter((item) => item.label !== "Dribbble")
                    .map((item) => (
                      <li key={item.label}>
                        <a href={item.href} className="underline underline-offset-4 hover:text-accent">
                          {item.label}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
              <p className="text-[15px]">Booking projects from January 2027</p>
            </div>
            <ContactForm />
          </div>
        </section>
        <Testimonial />
      </main>
      <Footer />
    </div>
  );
}

function Info({ label, href, value }: { label: string; href: string; value: string }) {
  return (
    <div>
      <p className="text-[12px] uppercase tracking-[0.18em] text-muted">{label}</p>
      <a href={href} className="mt-2 block text-[18px] underline underline-offset-4 hover:text-accent">
        {value}
      </a>
    </div>
  );
}
