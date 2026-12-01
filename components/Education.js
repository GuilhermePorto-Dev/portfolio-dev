import { profile } from "@/data/site";
import { GraduationCap } from "./Icons";
import Reveal from "./Reveal";
import { Section, SectionHeading } from "./ui";

export default function Education() {
  return (
    <Section id="formacao" aria-labelledby="formacao-title" className="border-t border-line">
      <SectionHeading id="formacao-title" eyebrow="Formação" title="Formação acadêmica" />
      <Reveal className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-white/[0.02] text-accent">
          <GraduationCap className="size-5" />
        </span>
        <div className="flex-1">
          <h3 className="text-lg font-medium text-fg">{profile.course}</h3>
          <p className="mt-1 text-muted">{profile.institution}</p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.06] px-3 py-1 text-sm text-accent">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          {profile.courseStatus}
        </span>
      </Reveal>
    </Section>
  );
}
