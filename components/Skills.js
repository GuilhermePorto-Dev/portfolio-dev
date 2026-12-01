import { skillGroups, technologies } from "@/data/skills";
import { skillIcons } from "./Icons";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./ui";

export default function Skills() {
  return (
    <Section id="conhecimentos" aria-labelledby="conhecimentos-title" className="border-t border-line">
      <SectionHeading
        id="conhecimentos-title"
        eyebrow="Conhecimentos técnicos"
        title="Tecnologias com que trabalho"
        intro="Tecnologias com as quais tenho contato e experiência prática em diferentes níveis — aprendidas e aplicadas no desenvolvimento dos meus projetos."
      />

      <Reveal>
        <h3 className="sr-only">Tecnologias</h3>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {technologies.map((t) => (
            <li
              key={t.name}
              className="flex flex-col justify-between gap-3 bg-bg p-5 transition-colors last:col-span-2 hover:bg-surface sm:last:col-span-1"
            >
              <span className="font-medium text-fg">{t.name}</span>
              <span className="font-mono text-[0.68rem] leading-relaxed text-subtle">
                {t.usedIn.length ? `Usado em: ${t.usedIn.join(", ")}` : "Estudos práticos"}
              </span>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = skillIcons[group.icon];
          return (
            <Reveal
              key={group.title}
              delay={(i % 3) * 80}
              className="group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong"
            >
              <span className="grid size-10 place-items-center rounded-xl border border-line bg-white/[0.02] text-accent transition-colors group-hover:border-accent/30">
                <Icon className="size-[18px]" />
              </span>
              <h3 className="mt-5 font-medium text-fg">{group.title}</h3>
              <ul className="mt-3 space-y-1.5">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
