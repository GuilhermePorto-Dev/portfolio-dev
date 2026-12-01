import { profile } from "@/data/site";
import Reveal from "./Reveal";
import { Section } from "./ui";

export default function About() {
  return (
    <Section id="sobre" aria-labelledby="sobre-title" className="border-t border-line">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">Sobre mim</p>
          <h2 id="sobre-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Do problema à solução funcional.
          </h2>
        </Reveal>

        <Reveal delay={100} className="space-y-5 text-base leading-relaxed text-muted text-pretty sm:text-lg lg:col-span-7 lg:col-start-6">
          <p>
            Sou estudante de <strong className="font-medium text-fg">Análise e Desenvolvimento de Sistemas</strong> e
            tenho grande interesse pelo desenvolvimento de software e pela construção de soluções tecnológicas.
          </p>
          <p>
            Busco constantemente transformar o conhecimento adquirido em projetos práticos, explorando tecnologias como
            JavaScript, Python, SQL, React e Next.js.
          </p>
          <p>
            Acredito que desenvolver software vai além de escrever código: envolve compreender problemas, estruturar
            soluções, pensar na experiência do usuário e construir ferramentas que realmente tenham utilidade.
          </p>
          <p>
            Atualmente, desenvolvo projetos próprios que me permitem aprofundar meus conhecimentos e enfrentar desafios
            reais de desenvolvimento.
          </p>

          <ul aria-label="Áreas de interesse" className="flex flex-wrap gap-2 pt-3">
            {profile.interests.map((i) => (
              <li key={i} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                {i}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
