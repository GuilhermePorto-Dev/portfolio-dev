import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { Section, SectionHeading } from "./ui";

export default function Projects() {
  return (
    <Section id="projetos" aria-labelledby="projetos-title" className="border-t border-line">
      <SectionHeading
        id="projetos-title"
        eyebrow="Projetos"
        title="O que já construí"
        intro="Projetos próprios, desenvolvidos do zero, que envolvem interface, dados, integrações e inteligência artificial."
      />
      <div className="space-y-10 sm:space-y-14">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} reversed={i % 2 === 1} />
        ))}
      </div>
    </Section>
  );
}
