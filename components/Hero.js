import { contact, profile } from "@/data/site";
import { ArrowRight, GitHub, LinkedIn } from "./Icons";
import { Button, Container } from "./ui";

const facts = [
  { label: "Formação", value: `${profile.course} — ${profile.institution}` },
  { label: "Foco", value: "Web, dados, APIs e IA" },
  { label: "Buscando", value: "Estágio e posições iniciais" },
];

export default function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.09] blur-[110px]"
      />

      <Container className="relative">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-line bg-white/[0.02] py-1 pl-2 pr-3.5 text-xs text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok/60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-ok" />
            </span>
            Aberto a oportunidades de estágio
          </p>

          <p className="animate-fade-up font-mono text-sm text-subtle [animation-delay:80ms]">
            {profile.name} · {profile.role}
          </p>

          <h1
            id="hero-title"
            className="mt-4 animate-fade-up text-4xl font-semibold leading-[1.08] tracking-tight text-fg text-balance [animation-delay:140ms] sm:text-6xl"
          >
            Transformando ideias em soluções através da{" "}
            <span className="text-accent">tecnologia.</span>
          </h1>

          <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-muted text-pretty [animation-delay:220ms] sm:text-xl">
            Estudante de Análise e Desenvolvimento de Sistemas, desenvolvendo soluções web e explorando tecnologias
            para resolver problemas reais.
          </p>

          <div className="mt-10 flex animate-fade-up flex-wrap items-center gap-3 [animation-delay:300ms]">
            <Button href="#projetos">
              Conheça meus projetos
              <ArrowRight className="size-4" />
            </Button>
            <Button href="#contato" variant="secondary">
              Entre em contato
            </Button>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub (abre em nova aba)"
                className="rounded-full p-2.5 text-muted transition-colors hover:bg-white/[0.04] hover:text-fg"
              >
                <GitHub />
              </a>
              {contact.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (abre em nova aba)"
                  className="rounded-full p-2.5 text-muted transition-colors hover:bg-white/[0.04] hover:text-fg"
                >
                  <LinkedIn />
                </a>
              )}
            </div>
          </div>
        </div>

        <dl className="mt-20 grid animate-fade-up gap-px overflow-hidden rounded-2xl border border-line bg-line [animation-delay:420ms] sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="bg-bg px-6 py-5">
              <dt className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-subtle">{f.label}</dt>
              <dd className="mt-1.5 text-sm text-fg">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
