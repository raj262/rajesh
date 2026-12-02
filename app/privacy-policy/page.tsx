import { Header } from "@/components/header";
import { Footer } from "@/components/site-chrome";
import { studio } from "@/lib/aurek";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy — Rajesh" };

const sections = [
  {
    title: "1. Who I am",
    text: `Rajesh is an independent design practice based in India. For any privacy question, write to ${studio.email}.`,
  },
  {
    title: "2. What I collect",
    text: "When you use the contact form I receive your name, email address, company, website and the details you choose to share. Basic, anonymous analytics help me understand which pages are visited.",
  },
  {
    title: "3. How it is used",
    text: "Your details are used only to reply to your enquiry and, if we work together, to manage the project. Nothing is sold or shared with advertisers.",
  },
  {
    title: "4. How long it is kept",
    text: "Enquiries that do not become projects are deleted after 12 months. Project records are kept for as long as the law requires.",
  },
  {
    title: "5. Your rights",
    text: `You can ask to see, correct or delete the information held about you at any time by emailing ${studio.email}.`,
  },
  {
    title: "6. Cookies",
    text: "This site uses only essential cookies and privacy-friendly analytics. No tracking pixels or advertising cookies are used.",
  },
  {
    title: "7. Changes",
    text: "If this policy changes, the date at the top of the page will be updated.",
  },
];

export default function PrivacyPage() {
  return (
    <div id="top">
      <Header />
      <main id="content" className="mx-auto max-w-[820px] px-6 pt-16 pb-24">
        <p className="text-[12px] uppercase tracking-[0.22em] text-muted">Legal</p>
        <p className="mt-4 text-[15px] text-muted">Last updated — November 2026</p>
        <h1 className="mt-6 text-[clamp(56px,10vw,96px)] font-medium leading-none tracking-[-0.05em]">Privacy</h1>
        <p className="mt-8 text-[18px] font-normal leading-relaxed">
          How this site collects, uses and protects the information you share. Plain language, no surprises.
        </p>
        <div className="mt-14 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-[22px] font-medium">{section.title}</h2>
              <p className="mt-3 text-[16px] font-normal leading-relaxed text-muted">{section.text}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
