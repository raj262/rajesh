import { ProjectCover } from "@/components/blocks";
import { Header } from "@/components/header";
import { Pill } from "@/components/pill";
import { Closing, Footer } from "@/components/site-chrome";
import { projectBySlug, projects } from "@/lib/aurek";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  return { title: project ? `${project.title} — Rajesh` : "Case Study — Rajesh" };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <div id="top">
      <Header />
      <main id="content">
        <article className="mx-auto max-w-[1180px] px-6 pt-10 pb-20">
          <Link href="/work" className="text-[14px] text-muted hover:text-ink">
            ← All work
          </Link>
          <p className="mt-10 text-[12px] uppercase tracking-[0.22em] text-muted">Case study — {project.index}</p>
          <h1 className="mt-4 text-[clamp(48px,8vw,88px)] font-medium leading-none tracking-[-0.045em]">
            {project.title}
          </h1>
          <dl className="mt-10 grid gap-6 border-y border-line py-8 sm:grid-cols-4">
            <Meta label="Client" value={project.client} />
            <Meta label="Discipline" value={project.discipline} />
            <Meta label="Services" value={project.services} />
            <Meta label="Year" value={project.year} />
          </dl>
          <p className="mt-10 max-w-3xl text-[20px] leading-relaxed font-normal">{project.summary}</p>
          <div className="mt-10">
            <ProjectCover src={project.image} title={project.title} />
          </div>
          <p className="mt-16 text-[12px] uppercase tracking-[0.22em] text-muted">(Overview)</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-3">
            <Block title="The brief" text={project.brief} />
            <Block title="The approach" text={project.approach} />
            <Block title="The outcome" text={project.outcome} />
          </div>
          <div className="mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-8">
            <div>
              <p className="text-[12px] uppercase tracking-[0.18em] text-muted">Next project</p>
              <Link href={`/work/${next.slug}`} className="mt-2 block text-[32px] font-medium tracking-tight hover:text-accent">
                {next.title}
              </Link>
            </div>
            <Pill href="/work">All projects</Pill>
          </div>
        </article>
        <Closing />
      </main>
      <Footer />
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[12px] uppercase tracking-[0.16em] text-muted">{label}</dt>
      <dd className="mt-2 text-[15px]">{value}</dd>
    </div>
  );
}

function Block({ title, text }: { title: string; text: string }) {
  return (
    <section>
      <h2 className="text-[22px] font-medium">{title}</h2>
      <p className="mt-3 text-[15px] font-normal leading-relaxed text-muted">{text}</p>
    </section>
  );
}
