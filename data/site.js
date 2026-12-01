// ─────────────────────────────────────────────────────────────
// Dados pessoais e de contato — edite aqui para atualizar o site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Guilherme Porto",
  initials: "GP",
  role: "Desenvolvedor em formação",
  course: "Análise e Desenvolvimento de Sistemas",
  institution: "IESB",
  courseStatus: "Em andamento",
  interests: ["Desenvolvimento web", "Análise de dados", "Banco de dados", "APIs", "Inteligência artificial"],
};

export const contact = {
  email: "guilherme.silvaportoo@gmail.com",
  github: "https://github.com/GuilhermePorto-Dev",
  githubUser: "GuilhermePorto-Dev",
  // Deixe vazio ("") para esconder o LinkedIn do site.
  linkedin: "https://www.linkedin.com/in/guilherme-porto-4a0913428/",
  linkedinUser: "guilherme-porto",
};

// URL pública do site (usada em SEO, sitemap e Open Graph).
// Na Vercel, defina NEXT_PUBLIC_SITE_URL com o domínio final.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const seo = {
  title: "Guilherme Porto — Desenvolvedor em formação",
  description:
    "Portfólio de Guilherme Porto, estudante de Análise e Desenvolvimento de Sistemas. Projetos web com Next.js, React, Supabase e inteligência artificial.",
};

export const navItems = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#conhecimentos", label: "Conhecimentos" },
  { href: "#formacao", label: "Formação" },
  { href: "#contato", label: "Contato" },
];
