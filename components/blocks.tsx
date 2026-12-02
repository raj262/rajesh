import { Pill } from "@/components/pill";
import { SplitHeading } from "@/components/split-heading";
import { plans, steps, ticker } from "@/lib/aurek";

const studioShots = [
  { src: "/media/studio-a.jpg", alt: "Paintbrushes on a palette" },
  { src: "/media/studio-b.jpg", alt: "Vases on a shelf" },
  { src: "/media/studio-c.jpg", alt: "A coloured hallway" },
  { src: "/media/studio-d.jpg", alt: "A woman in a green dress" },
  { src: "/media/studio-e.jpg", alt: "Spools of thread" },
  { src: "/media/studio-f.jpg", alt: "A linen tester on a colour chart" },
];

const heights = [300, 460, 250, 420, 360, 280];

export function StudioTicker() {
  const loop = [...studioShots, ...studioShots];
  return (
    <section className="overflow-hidden py-20" aria-label="In the studio">
      <div className="mx-auto mb-10 flex max-w-[1376px] items-baseline justify-between px-8">
        <p className="text-[12px] uppercase tracking-[0.22em] text-muted">02 — In the studio</p>
        <p className="text-[12px] uppercase tracking-[0.22em] text-muted">Sketch · Build · Ship</p>
      </div>
      <div className="ticker-track flex w-max items-end gap-5 px-4">
        {loop.map((shot, index) => (
          <figure key={`${shot.src}-${index}`} className="w-[220px]">
            <img
              src={shot.src}
              alt={index < studioShots.length ? shot.alt : ""}
              style={{ height: heights[index % heights.length] }}
              className="w-full rounded-[12px] object-cover"
            />
            <figcaption className="mt-3 text-[11px] tracking-[0.14em] text-muted uppercase">
              {ticker[index % ticker.length]}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function ProcessBlock() {
  return (
    <section className="bg-[#f6f6f6] py-28">
      <div className="mx-auto max-w-[1376px] px-8 lg:grid lg:grid-cols-[0.72fr_1.1fr] lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start lg:pb-32">
          <p className="text-[12px] uppercase tracking-[0.22em] text-muted">05 — Process</p>
          <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-muted">
            No surprises, no endless rounds — you always know what’s happening and what comes next.
          </p>
          <div className="mt-10">
            <SplitHeading
              scroll
              text="Process"
              className="text-[clamp(72px,11vw,128px)] leading-[0.85] font-normal tracking-[-0.055em]"
            />
            <p className="mt-1 text-[clamp(72px,11vw,128px)] leading-[0.85] font-normal tracking-[-0.055em] text-[#c8c8c8]">
              (04)
            </p>
          </div>
        </div>

        <ol className="relative mt-14 space-y-5 lg:mt-0">
          {steps.map((step, index) => {
            const dark = index % 2 === 0;
            return (
              <li
                key={step.index}
                className={`sticky overflow-hidden rounded-[8px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] ${
                  dark ? "bg-ink text-white" : "bg-white text-ink"
                }`}
                style={{ top: 140 + index * 28, zIndex: index + 1 }}
              >
                <div className="grid min-h-[360px] gap-6 p-6 sm:grid-cols-[1fr_200px] sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-2 text-[11px] uppercase tracking-[0.14em] ${
                          dark ? "bg-black text-white" : "bg-white text-ink shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
                        }`}
                      >
                        <span className="h-2 w-2 rounded-full bg-accent" />
                        {step.week}
                      </span>
                      <span className={`text-[12px] ${dark ? "text-white/45" : "text-muted"}`}>
                        {step.index} / 04
                      </span>
                    </div>
                    <p
                      className={`mt-10 text-[clamp(64px,8vw,88px)] leading-none font-normal tracking-[-0.05em] ${
                        dark ? "text-white/25" : "text-ink/12"
                      }`}
                    >
                      {step.index}
                    </p>
                    <h3 className="-mt-3 text-[clamp(36px,4vw,48px)] font-normal tracking-[-0.035em]">{step.title}</h3>
                    <p className={`mt-4 max-w-sm text-[15px] leading-relaxed ${dark ? "text-white/60" : "text-muted"}`}>
                      {step.text}
                    </p>
                  </div>
                  <img
                    src={step.image}
                    alt=""
                    className="hidden h-full min-h-[220px] w-full rounded-[8px] object-cover sm:block"
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function PricingBlock() {
  return (
    <section className="bg-sand py-28">
      <div className="mx-auto max-w-[1376px] px-8">
        <p className="text-[12px] uppercase tracking-[0.22em] text-muted">06 — Pricing</p>
        <p className="mt-4 max-w-xl text-[16px] font-normal text-muted">
          Clear scopes and fixed starting prices, so you can plan before we talk.
        </p>
        <SplitHeading
          scroll
          text="Pricing (03)"
          className="mt-6 text-[clamp(56px,8vw,96px)] leading-none font-medium tracking-[-0.05em]"
        />
        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <li
              key={plan.name}
              data-reveal
              className="flex flex-col rounded-[18px] bg-white p-8 shadow-[0_2px_4px_rgba(0,0,0,0.08),0_1px_0_rgba(0,0,0,0.04)]"
            >
              <h3 className="text-[28px] font-medium">{plan.name}</h3>
              <p className="mt-2 text-[12px] uppercase tracking-[0.16em] text-muted">{plan.time}</p>
              <p className="mt-6 text-[44px] font-medium tracking-tight">{plan.price}</p>
              <p className="mt-4 text-[15px] font-normal leading-relaxed text-muted">{plan.text}</p>
              <ol className="mt-6 flex-1 space-y-3 text-[15px] font-normal">
                {plan.points.map((point, index) => (
                  <li key={point} className="flex gap-3">
                    <span className="text-[12px] text-muted">{String(index + 1).padStart(2, "0")}</span>
                    {point}
                  </li>
                ))}
              </ol>
              <div className="mt-8">
                <Pill href="/contact">Start a project</Pill>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProjectCover({ src, title }: { src: string; title: string }) {
  return <img src={src} alt={title} className="aspect-[16/10] w-full rounded-[18px] object-cover" />;
}
