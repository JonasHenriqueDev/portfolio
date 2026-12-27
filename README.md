# Portfólio — Jonas Santos

Meu site pessoal, em português e inglês. A abertura é um planeta de blocos em WebGL que se abre num mapa plano.

**🔗 [jonashenriquedev.github.io/portfolio](https://jonashenriquedev.github.io/portfolio/)**

![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=flat&logo=vite&logoColor=white)
![WebGL 2](https://img.shields.io/badge/WebGL_2-990000?style=flat&logo=webgl&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat&logo=githubpages&logoColor=white)

## Destaques

- **Bilíngue (PT/EN)**: idioma detectado pelo navegador, com botão para alternar e escolha salva no `localStorage`.
- **Conteúdo separado do layout**: todos os textos ficam em [`src/i18n/translations.ts`](src/i18n/translations.ts), tipados; atualizar o portfólio é editar só esse arquivo.
- **Planeta sem biblioteca 3D**: o mundo é um mapa plano e periódico; o vertex shader em [`src/planet/renderer.ts`](src/planet/renderer.ts) dobra cada bloco em volta da câmera, a mesma ideia do mod [Space Blocks](https://github.com/JonasHenriqueDev/spaceblocks-spheretest).
- **Só React e CSS**: sem framework de UI, com a fonte Archivo servida pelo próprio site.
- **SEO básico**: meta description, Open Graph e URL canônica.

## Estrutura

```
src/
├── components/   # Navbar, Hero, Planet, Work, Projects, ReplayBuffer, About, Contact
├── planet/       # geração do mundo e renderizador WebGL
├── data/         # links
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
