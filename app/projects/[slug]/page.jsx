import { notFound } from 'next/navigation';
import { ArrowLeft, Beaker, ChevronRight, FlaskConical, Lightbulb, Wrench } from 'lucide-react';
import { projects } from '../../../src/data/projects';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | Research Portfolio`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero */}
      <section className="relative border-b border-slate-800 pt-24">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={project.image}
            alt=""
            className="h-full w-full object-cover opacity-15 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/90 to-slate-950" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 py-12 md:py-16 sm:px-6 lg:px-8">
          <a
            href="/#projects"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs md:text-sm text-slate-300 backdrop-blur transition hover:border-emerald-500/40 hover:text-emerald-300"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Portfolio
          </a>

          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] md:text-xs font-semibold uppercase tracking-wider text-emerald-300">
            <FlaskConical className="h-3.5 w-3.5" /> {project.category}
          </p>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-base md:text-lg leading-relaxed text-slate-300">
            {project.overview}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-[10px] md:text-xs font-medium text-slate-300 backdrop-blur"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="mx-auto max-w-5xl px-4 py-12 md:py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-2 text-emerald-300">
          <Beaker className="h-5 w-5" />
          <h2 className="text-xl md:text-2xl font-bold text-white">Methodology</h2>
        </div>

        <ol className="space-y-4">
          {project.methodology.map((step, i) => (
            <li
              key={i}
              className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5"
            >
              <span className="flex h-7 w-7 md:h-8 md:w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-xs md:text-sm font-bold text-emerald-400">
                {i + 1}
              </span>
              <p className="text-sm md:text-base leading-relaxed text-slate-300">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Tools */}
      <section className="mx-auto max-w-5xl px-4 pb-12 md:pb-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-2 text-cyan-300">
          <Wrench className="h-5 w-5" />
          <h2 className="text-xl md:text-2xl font-bold text-white">Tools & Technologies</h2>
        </div>

        <div className="flex flex-wrap gap-2 md:gap-3">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium text-slate-200"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      {/* Outcomes */}
      <section className="mx-auto max-w-5xl px-4 pb-12 md:pb-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-2 text-emerald-300">
          <ChevronRight className="h-5 w-5" />
          <h2 className="text-xl md:text-2xl font-bold text-white">Key Outcomes</h2>
        </div>

        <ul className="space-y-3">
          {project.outcomes.map((outcome, i) => (
            <li
              key={i}
              className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 md:p-5"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              <p className="text-sm md:text-base leading-relaxed text-slate-300">{outcome}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Future Work */}
      <section className="mx-auto max-w-5xl px-4 pb-20 md:pb-24 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 p-6 md:p-8">
          <div className="mb-4 flex items-center gap-2 text-emerald-300">
            <Lightbulb className="h-5 w-5" />
            <h2 className="text-lg md:text-xl font-bold text-white">Future Directions</h2>
          </div>
          <p className="text-sm md:text-base leading-relaxed text-slate-300">{project.futureWork}</p>
        </div>
      </section>
    </div>
  );
}
