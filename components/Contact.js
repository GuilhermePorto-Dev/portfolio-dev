import { contact } from "@/data/site";
import CopyEmail from "./CopyEmail";
import { ArrowUpRight, GitHub, LinkedIn, Mail } from "./Icons";
import Reveal from "./Reveal";
import { Section } from "./ui";

export default function Contact() {
  const links = [
    {
      label: "E-mail",
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
      external: false,
    },
    contact.linkedin && {
      label: "LinkedIn",
      value: `in/${contact.linkedinUser}`,
      href: contact.linkedin,
      icon: LinkedIn,
      external: true,
    },
    {
      label: "GitHub",
      value: `@${contact.githubUser}`,
      href: contact.github,
      icon: GitHub,
      external: true,
    },
  ].filter(Boolean);

  return (
    <Section id="contato" aria-labelledby="contato-title" className="border-t border-line">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-14 sm:px-12 sm:py-20">
        <Reveal className="relative max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">Contato</p>
          <h2 id="contato-title" className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Vamos conversar?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">
            Estou aberto a oportunidades, desafios e conexões na área de tecnologia.
          </p>
          <div className="mt-8">
            <CopyEmail email={contact.email} />
          </div>
        </Reveal>

        <Reveal delay={120} as="ul" className="relative mt-12 grid grid-cols-1 gap-3 lg:grid-cols-[1.5fr_1fr_1fr]">
          {links.map(({ label, value, href, icon: Icon, external }) => (
            <li key={label} className="min-w-0">
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-bg/60 p-4 transition-colors hover:border-line-strong hover:bg-bg"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line text-muted transition-colors group-hover:text-fg">
                  <Icon className="size-[18px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-subtle">{label}</span>
                  <span className="block truncate text-sm text-fg">{value}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                {external && <span className="sr-only">(abre em nova aba)</span>}
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
