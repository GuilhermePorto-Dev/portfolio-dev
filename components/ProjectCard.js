import Image from "next/image";
import BrowserFrame from "./BrowserFrame";
import IbiraporuMockup from "./IbiraporuMockup";
import Reveal from "./Reveal";
import { ArrowUpRight, Check, Lock } from "./Icons";
import { Button, Tag } from "./ui";

function Media({ project }) {
  const { media } = project;

  if (media.type === "image") {
    return (
      <BrowserFrame url={media.url}>
        <Image
          src={media.src}
          alt={media.alt}
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="h-auto w-full"
          priority={project.index === "01"}
        />
      </BrowserFrame>
    );
  }

  return (
    <figure>
      <BrowserFrame url="ibiraporu · demonstração" locked>
        <IbiraporuMockup />
      </BrowserFrame>
      <figcaption className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-subtle">
        <Lock className="mt-px size-3.5 shrink-0" />
        {media.caption}
      </figcaption>
    </figure>
  );
}

export default function ProjectCard({ project, reversed = false }) {
  const titleId = `${project.id}-title`;

  return (
    <Reveal
      as="article"
      aria-labelledby={titleId}
      className="overflow-hidden rounded-3xl border border-line bg-surface"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div
          className={`min-w-0 border-b border-line bg-surface-2/60 p-4 sm:p-8 lg:col-span-7 lg:border-b-0 ${
            reversed ? "lg:order-2 lg:border-l" : "lg:border-r"
          }`}
        >
          <div className="lg:sticky lg:top-24">
            <Media project={project} />
          </div>
        </div>

        <div className="flex min-w-0 flex-col p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-mono text-xs text-subtle">{project.index}</span>
            <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{project.kind}</span>
          </div>

          <h3 id={titleId} className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            {project.name}
          </h3>

          <p
            className={`mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs ${
              project.proprietary ? "border-warn/25 text-warn/90" : "border-ok/25 text-ok/90"
            }`}
          >
            {project.proprietary ? <Lock className="size-3" /> : <span className="size-1.5 rounded-full bg-ok" aria-hidden="true" />}
            {project.badge}
          </p>

          <p className="mt-5 leading-relaxed text-muted text-pretty">{project.summary}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted text-pretty">{project.description}</p>

          <div className="mt-6 rounded-xl border border-line bg-white/[0.02] p-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-subtle">Problema que resolve</p>
            <p className="mt-1.5 text-sm leading-relaxed text-fg/90 text-pretty">{project.problem}</p>
          </div>

          <h4 className="mt-7 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-subtle">Funcionalidades</h4>
          <ul className="mt-3 space-y-2">
            {project.features.map((f) => {
              const label = typeof f === "string" ? f : f.label;
              const wip = typeof f === "object" && f.wip;
              return (
                <li key={label} className="flex gap-2.5 text-sm text-muted">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>
                    {label}
                    {wip && (
                      <span className="ml-2 rounded border border-warn/30 px-1.5 py-px text-[0.68rem] text-warn">
                        Em desenvolvimento
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>

          <h4 className="sr-only">Tecnologias</h4>
          <ul className="mt-7 flex flex-wrap gap-1.5" aria-label="Tecnologias utilizadas">
            {project.tech.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-1 lg:mt-auto lg:pt-8">
            {project.link ? (
              <Button href={project.link.href} external aria-label={`${project.link.label}: ${project.name} (abre em nova aba)`}>
                {project.link.label}
                <ArrowUpRight className="size-4" />
              </Button>
            ) : (
              <p className="text-xs leading-relaxed text-subtle">
                Código-fonte fechado. Detalhes técnicos podem ser apresentados em entrevista.
              </p>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
