// ─────────────────────────────────────────────────────────────
// Tecnologias e conhecimentos. "usedIn" lista os projetos em que a
// tecnologia foi aplicada — sem níveis ou porcentagens inventadas.
// ─────────────────────────────────────────────────────────────

export const technologies = [
  { name: "JavaScript", usedIn: ["Saturnools", "Ibiraporu"] },
  { name: "React", usedIn: ["Saturnools", "Ibiraporu"] },
  { name: "Next.js", usedIn: ["Saturnools", "Ibiraporu"] },
  { name: "Tailwind CSS", usedIn: ["Ibiraporu"] },
  { name: "Supabase", usedIn: ["Saturnools", "Ibiraporu"] },
  { name: "SQL", usedIn: ["Ibiraporu"] },
  { name: "APIs REST", usedIn: ["Saturnools", "Ibiraporu"] },
  { name: "Inteligência Artificial", usedIn: ["Saturnools", "Ibiraporu"] },
  { name: "Python", usedIn: [] },
];

export const skillGroups = [
  {
    icon: "code",
    title: "Desenvolvimento Front-end",
    items: ["React", "Next.js (App Router)", "JavaScript", "Tailwind CSS", "Interfaces responsivas"],
  },
  {
    icon: "server",
    title: "Desenvolvimento Back-end",
    items: ["Lógica server-side com Next.js", "Autenticação de usuários", "Controle de acesso", "Python"],
  },
  {
    icon: "database",
    title: "Banco de Dados",
    items: ["SQL", "PostgreSQL", "Supabase", "Estruturação de bases de dados"],
  },
  {
    icon: "link",
    title: "Integrações e APIs",
    items: ["APIs REST", "Stripe (pagamentos)", "Integração com serviços externos"],
  },
  {
    icon: "sparkles",
    title: "Inteligência Artificial",
    items: ["OpenAI API", "Funcionalidades baseadas em IA", "IA aplicada à análise de dados"],
  },
  {
    icon: "branch",
    title: "Ferramentas e versionamento",
    items: ["Git", "GitHub", "VS Code", "Vercel"],
  },
];
