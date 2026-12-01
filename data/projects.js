// ─────────────────────────────────────────────────────────────
// Projetos. Para marcar uma funcionalidade como "em desenvolvimento",
// troque a string por { label: "...", wip: true }.
// ─────────────────────────────────────────────────────────────

export const projects = [
  {
    id: "saturnools",
    index: "01",
    name: "Saturnools",
    kind: "Plataforma web com IA",
    badge: "Em produção",
    summary:
      "Uma plataforma web que explora o uso de inteligência artificial para oferecer funcionalidades e ferramentas digitais aos usuários.",
    description:
      "O projeto envolve desenvolvimento de interface, autenticação, integração com serviços externos, gerenciamento de dados e implementação de funcionalidades baseadas em IA.",
    problem:
      "Reúne em um só lugar ferramentas do dia a dia — como removedor de fundo, texto para voz e gerador de prompts — sem precisar procurar cada uma separadamente.",
    features: [
      "Ferramentas com IA: texto para voz, gerador de prompts e de legendas",
      "Utilitários de imagem, QR Code, paleta de cores e JSON",
      "Autenticação de usuários",
      "Planos de assinatura com pagamentos",
      "Integração com serviços externos",
    ],
    tech: ["Next.js", "React", "JavaScript", "Supabase", "OpenAI API", "Stripe"],
    link: { href: "https://saturnools.com", label: "Acessar projeto" },
    media: {
      type: "image",
      src: "/projects/saturnools.png",
      width: 1440,
      height: 900,
      alt: "Página inicial do Saturnools mostrando as ferramentas em destaque: removedor de fundo, texto para áudio e gerador de QR Code.",
      url: "saturnools.com",
    },
  },
  {
    id: "ibiraporu",
    index: "02",
    name: "Ibiraporu",
    kind: "Inteligência de dados",
    badge: "Projeto autoral — Plataforma proprietária",
    proprietary: true,
    summary:
      "Uma plataforma de organização e inteligência de dados empresariais, desenvolvida para ajudar pequenas e médias empresas a transformar informações dispersas em dados estruturados e úteis para a tomada de decisões.",
    description:
      "O sistema foi pensado para trabalhar com arquivos empresariais, como planilhas e documentos, permitindo organizar informações, estruturar bases de dados, acompanhar indicadores e gerar análises.",
    problem:
      "Pequenas e médias empresas costumam ter dados espalhados em planilhas e documentos. O Ibiraporu centraliza e estrutura essas informações para apoiar decisões.",
    features: [
      "Importação e organização de planilhas e documentos",
      "Estruturação e validação de dados",
      "Dashboards e indicadores empresariais",
      "Gestão de dados por empresa",
      "Inteligência artificial aplicada à análise de informações",
      "Controle de acesso e organização multiempresa",
    ],
    tech: ["Next.js", "React", "JavaScript", "Tailwind CSS", "Supabase", "PostgreSQL", "APIs de IA"],
    link: { href: "https://ibiraporu.com.br", label: "Acessar projeto" },
    media: {
      type: "image",
      src: "/projects/ibiraporu-inicio.png",
      width: 1350,
      height: 508,
      alt: "Tela inicial do Ibiraporu em um workspace de teste, com atalhos para dados e dashboards e indicadores de datasets ativos, registros, importações e pontos de atenção.",
      url: "ibiraporu.com.br",
      locked: true,
      caption: "Captura real da plataforma em um workspace de teste. Código-fonte e dados de clientes são confidenciais.",
    },
  },
];
