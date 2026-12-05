# Portfólio — Jonas Santos

Site pessoal com resumo, experiências, skills, publicações e projetos, em português e inglês.

**🔗 [jonashenriquedev.github.io/portfolio](https://jonashenriquedev.github.io/portfolio/)**

![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=flat&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat&logo=githubpages&logoColor=white)

## Destaques

- **Bilíngue (PT/EN)**: idioma detectado pelo navegador, com botão para alternar e escolha salva no `localStorage`.
- **Conteúdo separado do layout**: todos os textos ficam em [`src/i18n/translations.ts`](src/i18n/translations.ts), tipados; atualizar o portfólio é editar só esse arquivo.
- **Sem dependências de UI**: componentes próprios com Tailwind CSS 4 e ícones do `lucide-react`.
- **SEO básico**: meta description, Open Graph e URL canônica.

## Estrutura

```
src/
├── components/   # Navbar, Header, About, Experience, Skills, Publications, Projects, Footer
├── i18n/         # provider de idioma + textos em PT e EN
├── assets/       # foto de perfil
└── App.tsx       # ordem das seções
```

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:5173/portfolio/
npm run build    # checagem de tipos + build de produção em dist/
npm run lint
```

## Deploy

Publicado no GitHub Pages a partir da branch `gh-pages`:

```bash
npm run deploy   # build + publica dist/ com gh-pages
```

---

📫 [LinkedIn](https://www.linkedin.com/in/jonashssantos/) · [GitHub](https://github.com/JonasHenriqueDev)
