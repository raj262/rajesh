import { Header } from "@/components/header";
import { Pill } from "@/components/pill";
import { Footer } from "@/components/site-chrome";

export function Missing() {
  return (
    <div id="top">
      <Header />
      <main id="content" className="mx-auto max-w-[1180px] px-6 py-24">
        <p className="text-[12px] uppercase tracking-[0.22em] text-muted">(00) — Missing</p>
        <h1 className="mt-6 text-[clamp(72px,16vw,160px)] font-medium leading-none tracking-[-0.06em]">404</h1>
        <p className="mt-6 max-w-md text-[18px] font-normal text-muted">
          This page doesn’t exist. The work, the studio and the contact form are still here.
        </p>
        <div className="mt-10">
          <Pill href="/">Back home</Pill>
        </div>
      </main>
      <Footer />
    </div>
  );
}
