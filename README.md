# Portfólio — Guilherme Porto

Portfólio profissional feito com **Next.js (App Router)**, **React**, **JavaScript** e **Tailwind CSS v4**. É um site estático, sem backend e sem banco de dados.

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Editar conteúdo

O conteúdo fica separado do layout, na pasta `data/`:

| Arquivo | O que contém |
| --- | --- |
| `data/site.js` | Nome, e-mail, GitHub, LinkedIn, textos de SEO e menu |
| `data/projects.js` | Projetos (textos, funcionalidades, tecnologias, links e imagens) |
| `data/skills.js` | Tecnologias e categorias de conhecimentos |

- **Funcionalidade em desenvolvimento:** em `data/projects.js`, troque o texto por `{ label: "Texto", wip: true }`. O site mostra um selo "Em desenvolvimento".
- **Esconder o LinkedIn:** deixe `linkedin: ""` em `data/site.js`.
- **Trocar a captura do Saturnools:** substitua `public/projects/saturnools.png` por uma imagem de 1440×900.
- **Ibiraporu:** a imagem é uma ilustração feita em código (`components/IbiraporuMockup.js`), com dados fictícios. Ela não usa nenhuma tela, dado ou código real do produto.

## Publicar na Vercel

1. Suba a pasta para um repositório no GitHub.
2. Na Vercel, clique em **Add New → Project** e importe o repositório. A Vercel detecta o Next.js sozinha.
3. (Opcional) Em **Settings → Environment Variables**, crie `NEXT_PUBLIC_SITE_URL` com o domínio final (ex.: `https://seudominio.com`). Sem ela, o site usa o domínio `*.vercel.app` do projeto para SEO e Open Graph.
