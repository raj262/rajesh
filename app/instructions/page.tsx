import { Header } from "@/components/header";
import { Footer } from "@/components/site-chrome";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "How to edit — Rajesh" };

const groups = [
  {
    index: "01",
    title: "Animations",
    items: [
      ["Text reveals", "Big headings rise in letter by letter. Change the trigger, delay, or split by letter, word, or line."],
      ["Appear on scroll", "Sections and cards fade up as they enter the screen. Distance, duration and delay stay consistent across pages."],
      ["Studio marquee", "The In the studio strip scrolls on a loop. Reduced motion turns the ticker off."],
      ["Project cards", "Work cards link to a case study. Hover shifts the title toward the accent colour."],
      ["Hover states", "Buttons fill orange and keep black text so the label stays readable."],
    ],
  },
  {
    index: "02",
    title: "Content",
    items: [
      ["Projects", "Each case study lives at /work/[slug]. Home and the work index both read the same list."],
      ["Pricing and services", "Plans appear on Home and Services. Services open one at a time."],
      ["Contact form", "The form opens the visitor’s email app with the message filled in for designer.rajesh567@gmail.com."],
    ],
  },
  {
    index: "03",
    title: "Pages",
    items: [
      ["Navigation", "Work, About, Services and Contact are separate pages, shared from one header and footer."],
      ["Legal", "Privacy policy, this guide, the style guide and the 404 page are linked from the footer."],
    ],
  },
];

export default function InstructionsPage() {
  return (
    <div id="top">
      <Header />
      <main id="content" className="mx-auto max-w-[820px] px-6 pt-16 pb-24">
        <p className="text-[12px] uppercase tracking-[0.22em] text-muted">Template — Instructions</p>
        <p className="mt-4 text-[15px]">Read before editing</p>
        <h1 className="mt-6 text-[clamp(56px,10vw,96px)] font-medium leading-none tracking-[-0.05em]">
          How to <span className="text-muted">(Edit)</span>
        </h1>
        <p className="mt-8 text-[18px] font-normal leading-relaxed text-muted">
          Everything you need to make Rajesh yours: pages, projects, pricing, the contact form and the shared header and footer.
        </p>
        <div className="mt-14 space-y-14">
          {groups.map((group) => (
            <section key={group.index}>
              <h2 className="text-[12px] uppercase tracking-[0.22em] text-muted">
                {group.index} — {group.title}
              </h2>
              <ul className="mt-6 space-y-6">
                {group.items.map(([title, text]) => (
                  <li key={title}>
                    <h3 className="text-[22px] font-medium">{title}</h3>
                    <p className="mt-2 text-[16px] font-normal leading-relaxed text-muted">{text}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
