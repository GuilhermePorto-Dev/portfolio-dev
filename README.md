# Portfólio — Guilherme Porto

Portfólio profissional feito com **Next.js (App Router)**, **React**, **JavaScript** e **Tailwind CSS v4**. É um site estático, sem backend e sem banco de dados.


## Editar conteúdo

O conteúdo fica separado do layout, na pasta `data/`:

| Arquivo | O que contém |
| --- | --- |
| `data/site.js` | Nome, e-mail, GitHub, LinkedIn, textos de SEO e menu |
| `data/projects.js` | Projetos (textos, funcionalidades, tecnologias, links e imagens) |
| `data/skills.js` | Tecnologias e categorias de conhecimentos |

- **Funcionalidade em desenvolvimento:** em `data/projects.js`, troque o texto por `{ label: "Texto", wip: true }`. O site mostra um selo "Em desenvolvimento".
- **Esconder o LinkedIn:** deixe `linkedin: ""` em `data/site.js`.
- **Trocar as capturas:** substitua os arquivos em `public/projects/` e ajuste `width` e `height` em `data/projects.js`.
- **Ibiraporu:** a captura vem de um workspace de teste ("Empresa Teste"). Antes de trocar a imagem, confira se não aparecem dados de clientes.

