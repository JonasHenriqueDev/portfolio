export type Locale = 'pt' | 'en'

export type ExperienceItem = {
  period: string
  company: string
  role: string
  highlights: string[]
  tags: string[]
}

export type ProjectItem = {
  title: string
  description: string
  tags: string[]
  href?: string
  repo?: string
  featured?: boolean
}

export type SkillGroup = {
  group: string
  items: string[]
}

export type Translations = {
  nav: {
    brand: string
    links: { href: string; label: string }[]
    contact: string
    toggleShort: string
    toggleAriaLabel: string
  }
  header: {
    kicker: string
    name: string
    summary: string
    ctaProjects: string
    ctaExperience: string
    photoAlt: string
    stackLine: string
  }
  about: {
    kicker: string
    title: string
    p1: string
    p2: string
    info: {
      locationLabel: string
      locationValue: string
      emailLabel: string
      emailValue: string
      educationLabel: string
      educationValue: string
      languagesLabel: string
      languagesValue: string
    }
  }
  experience: {
    kicker: string
    title: string
    items: ExperienceItem[]
  }
  skills: {
    kicker: string
    title: string
    groups: SkillGroup[]
  }
  projects: {
    kicker: string
    title: string
    featuredBadge: string
    items: ProjectItem[]
    contact: {
      kicker: string
      title: string
      description: string
      emailCta: string
      linkedinCta: string
    }
  }
  footer: {
    rightsTemplate: string
  }
}

export const translations: Record<Locale, Translations> = {
  pt: {
    nav: {
      brand: 'Jonas Santos',
      links: [
        { href: '#sobre', label: 'Resumo' },
        { href: '#experiencia', label: 'Experiências' },
        { href: '#skills', label: 'Skills' },
        { href: '#projetos', label: 'Projetos' },
      ],
      contact: 'Contato',
      toggleShort: 'EN',
      toggleAriaLabel: 'Mudar idioma para inglês',
    },
    header: {
      kicker: 'Desenvolvedor de Software Full Stack | Integrações e APIs',
      name: 'Jonas Santos',
      summary:
        '+3 anos construindo sistemas em produção com Node.js, TypeScript, PHP/Laravel e NestJS. Integrações de pagamento e CRM, APIs REST, performance e infraestrutura em AWS.',
      ctaProjects: 'Ver projetos',
      ctaExperience: 'Experiências',
      photoAlt: 'Foto de Jonas Santos',
      stackLine:
        'Node.js • TypeScript • NestJS • Laravel • Angular • Next.js • React • PostgreSQL • Redis • Stripe • Docker • AWS',
    },
    about: {
      kicker: 'Resumo',
      title: 'Full stack com foco em integrações e APIs',
      p1:
        'Desenvolvedor de software full stack com foco em integrações e APIs REST, atuando com Node.js, TypeScript, PHP/Laravel e NestJS em sistemas em produção. No front, trabalho com Angular, Next.js, React e Material UI; no mobile, com React Native.',
      p2:
        'Experiência com pagamentos e assinaturas (Stripe e webhooks), sincronização entre CRM e cobrança (HubSpot, Pipedrive, n8n), ERP com mais de 250 usuários, idempotência com Redis, arquitetura hexagonal e multitenancy, além de redução de custos de infraestrutura na AWS.',
      info: {
        locationLabel: 'Local',
        locationValue: 'Garanhuns, PE — Brasil',
        emailLabel: 'Email',
        emailValue: 'jonashssantos@gmail.com',
        educationLabel: 'Formação',
        educationValue: 'Engenharia de Software — UPE (2022–2026)',
        languagesLabel: 'Idiomas',
        languagesValue: 'PT (nativo) • EN (B2)',
      },
    },
    experience: {
      kicker: 'Experiências',
      title: 'Experiência profissional',
      items: [
        {
          period: 'fev/2026 — atual',
          company: 'Modifique Digital',
          role: 'Desenvolvedor de Software Full Stack',
          highlights: [
            'Integração de pagamentos com Stripe e webhooks: catálogo e mapeamento de produtos, cobrança, assinaturas, upgrades e cancelamentos.',
            'Integração de HubSpot e Pipedrive com Stripe para sincronizar dados entre CRM e cobrança; automação de fluxos com n8n.',
            'Sistemas em produção com JavaScript e TypeScript, atendendo mais de 1000 usuários ativos mensais, com levantamento de requisitos direto com clientes.',
            'Interfaces web com Angular, Next.js e Material UI, apps mobile com React Native e APIs REST com Node.js e Express.',
            'Integrações com SMS, RCS, chamadas de voz e assinatura digital com ZapSign.',
            'Diagnóstico de falhas de integração (logs, erros de APIs e webhooks, inconsistências de dados); testes com Postman e documentação com Swagger.',
            'Regras de negócio e otimização de consultas com procedures SQL; uso de agentes de IA na automação de tarefas de desenvolvimento.',
          ],
          tags: ['TypeScript', 'Node.js', 'Express', 'Angular', 'Next.js', 'React Native', 'Stripe', 'HubSpot', 'Pipedrive', 'n8n', 'SQL'],
        },
        {
          period: 'jan/2025 — dez/2025',
          company: 'Wolf Code Solutions',
          role: 'Desenvolvedor de Software Full Stack',
          highlights: [
            'ERP para a construção civil com PHP, Laravel, React e PostgreSQL, apoiando processos de mais de 250 funcionários (módulos financeiro, gestão de funcionários e estoque).',
            'Otimização de consultas e da aplicação, com redução superior a 70% no tempo de resposta.',
            'Idempotência com Redis para evitar processamento duplicado de requisições à API.',
            'API REST com NestJS, arquitetura hexagonal e multitenancy, com foco em testabilidade e evolução independente dos módulos.',
            'Padronização do ambiente com Docker e documentação de APIs com Swagger; GitHub e Jira no fluxo de desenvolvimento.',
          ],
          tags: ['PHP', 'Laravel', 'React', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'Swagger'],
        },
        {
          period: 'abr/2024 — dez/2024',
          company: 'Freelancer',
          role: 'Desenvolvedor Backend — Plataforma de Videoaulas',
          highlights: [
            'Backend em PHP, Laravel e PostgreSQL (API REST, playlists, usuários e permissões) para mais de 150 usuários ativos.',
            'Autenticação com Laravel Sanctum e autorização por perfis (RBAC); Amazon S3 para armazenamento de imagens.',
            'Containerização com Docker e deploy na AWS com Lambda (Bref PHP), reduzindo cerca de 50% do custo de hospedagem.',
          ],
          tags: ['PHP', 'Laravel', 'PostgreSQL', 'Sanctum', 'RBAC', 'Amazon S3', 'AWS Lambda', 'Docker'],
        },
        {
          period: 'jan/2023 — fev/2024',
          company: 'LMTS — Laboratório Multidisciplinar de Tecnologias Sociais (UPE/UFAPE)',
          role: 'Desenvolvedor Web (bolsista PROGRAD)',
          highlights: [
            'Desenvolvimento em Laravel do SGPA (Sistema de Gestão de Programas Acadêmicos: estágios, editais etc.), usado pela UPE e pela UFAPE.',
            'Modelagem de banco de dados, regras de negócio e digitalização de processos administrativos.',
          ],
          tags: ['PHP', 'Laravel', 'MySQL'],
        },
        {
          period: 'mar/2026 — jul/2026',
          company: 'Universidade de Pernambuco',
          role: 'Monitor de Qualidade de Software',
          highlights: [
            'Apoio a alunos na produção de trabalhos e artigos científicos e explicações teóricas da disciplina de Qualidade de Software.',
          ],
          tags: ['Qualidade de Software'],
        },
      ],
    },
    skills: {
      kicker: 'Skills',
      title: 'Tecnologias e práticas',
      groups: [
        {
          group: 'Linguagens & Back-end',
          items: ['JavaScript / TypeScript', 'Node.js / Express', 'NestJS', 'PHP / Laravel', 'APIs REST e webhooks', 'Arquitetura hexagonal, multitenancy, RBAC'],
        },
        {
          group: 'Front-end & Mobile',
          items: ['Angular', 'Next.js', 'React', 'Material UI', 'React Native'],
        },
        {
          group: 'Dados & Cache',
          items: ['PostgreSQL', 'MySQL', 'SQL (procedures, otimização)', 'Redis (idempotência)'],
        },
        {
          group: 'Integrações',
          items: ['Stripe (pagamentos e assinaturas)', 'HubSpot / Pipedrive', 'n8n', 'ZapSign', 'SMS / RCS'],
        },
        {
          group: 'Infra & DevOps',
          items: ['Docker', 'AWS (Lambda / S3)', 'Git / GitHub', 'Jira'],
        },
        {
          group: 'Qualidade & Ferramentas',
          items: ['Testes', 'Qualidade de Software', 'Postman', 'Swagger', 'Agentes de IA'],
        },
      ],
    },
    projects: {
      kicker: 'Projetos',
      title: 'Em destaque',
      featuredBadge: 'Destaque',
      items: [
        {
          title: 'Automação de Vagas',
          description:
            'Coleta vagas remotas de várias fontes (GitHub, Gupy, Greenhouse/Lever/Ashby, APIs e e-mail), aplica filtros, calcula o match com o currículo e gera um CV personalizado em PDF com LLMs, validando o resultado contra dados inventados e alternando entre provedores. Painel web com FastAPI + HTMX, alertas no Discord e deploy em VM com systemd e Caddy.',
          tags: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'HTMX', 'LLMs', 'Typst', 'Discord'],
          repo: 'https://github.com/jonashenriquedev/automacao-vagas',
          featured: true,
        },
        {
          title: 'OpenSpeak',
          description:
            'Transmissão de vídeo P2P (tela, janela ou câmera, com áudio) inspirada no streaming do TeamSpeak 6. App nativo para Windows com Qt 6/QML, WebRTC (libdatachannel) e codificação por hardware com FFmpeg/NVENC, cliente web e servidor em Node.js, com instalador e atualização automática.',
          tags: ['C++', 'Qt 6', 'QML', 'WebRTC', 'FFmpeg', 'Node.js', 'JavaScript'],
          repo: 'https://github.com/jonashenriquedev/OpenSpeak',
          featured: true,
        },
        {
          title: 'Space Blocks — Spheretest',
          description:
            'Mod de Minecraft (Java 1.21.1 / NeoForge) que reproduz o Spheretest de Jeija: um mapa plano finito com bordas conectadas, desenhado como planeta por uma projeção exponencial em shader. Geração de planetas por tipo (terra, deserto, selva, Nether...) sobre o pipeline nativo do jogo, com comandos e interface próprios.',
          tags: ['Java 21', 'NeoForge', 'Minecraft', 'GLSL', 'Shaders'],
          repo: 'https://github.com/jonashenriquedev/spaceblocks-spheretest',
          featured: true,
        },
        {
          title: 'Mimir Pipeline (TCC)',
          description:
            'Pipeline experimental do TCC que compara correções de apontamentos de manutenibilidade do SonarQube com e sem filtragem por LLM, executando build e testes em cópias Git isoladas e gerando relatórios em HTML, CSV e JSON.',
          tags: ['Python', 'SonarQube', 'LLMs', 'Docker', 'PostgreSQL'],
          repo: 'https://github.com/jonashenriquedev/Mimir-Pipeline',
          featured: true,
        },
        {
          title: 'Sistema de Gestão de Pedidos e Estoque',
          description:
            'Sistema full stack para gerenciamento de pedidos, produtos e usuários. Autenticação JWT, RBAC, processamento assíncrono com filas/Redis e testes no backend (Pest). CI com GitHub Actions e frontend em React + Vite + Tailwind.',
          tags: ['Laravel', 'PHP', 'PostgreSQL', 'Redis', 'Horizon', 'React', 'Vite', 'Tailwind', 'JWT', 'GitHub Actions', 'Pest'],
          repo: 'https://github.com/jonashenriquedev/order-mananger-crud',
        },
        {
          title: 'TechCycle — Microsserviços',
          description:
            'Backend de uma plataforma de reciclagem de eletrônicos em microsserviços (pontos de coleta, recompensas, marketplace e notificações) com API Gateway, service discovery e mensageria assíncrona com Kafka.',
          tags: ['Java', 'Spring Boot', 'Spring Cloud', 'Kafka', 'Microsserviços'],
          repo: 'https://github.com/jonashenriquedev/techcycle-integracao-sistemas-api',
        },
      ],
      contact: {
        kicker: 'Contato',
        title: 'Vamos conversar',
        description: 'Quer falar sobre um projeto, vaga ou parceria? Me chame no email ou LinkedIn.',
        emailCta: 'Email',
        linkedinCta: 'LinkedIn',
      },
    },
    footer: {
      rightsTemplate: '© {year} Jonas Santos. Todos os direitos reservados.',
    },
  },
  en: {
    nav: {
      brand: 'Jonas Santos',
      links: [
        { href: '#sobre', label: 'About' },
        { href: '#experiencia', label: 'Experience' },
        { href: '#skills', label: 'Skills' },
        { href: '#projetos', label: 'Projects' },
      ],
      contact: 'Contact',
      toggleShort: 'PT',
      toggleAriaLabel: 'Switch language to Portuguese',
    },
    header: {
      kicker: 'Full Stack Software Developer | Integrations and APIs',
      name: 'Jonas Santos',
      summary:
        '3+ years building production systems with Node.js, TypeScript, PHP/Laravel and NestJS. Payment and CRM integrations, REST APIs, performance and AWS infrastructure.',
      ctaProjects: 'View projects',
      ctaExperience: 'Experience',
      photoAlt: 'Photo of Jonas Santos',
      stackLine:
        'Node.js • TypeScript • NestJS • Laravel • Angular • Next.js • React • PostgreSQL • Redis • Stripe • Docker • AWS',
    },
    about: {
      kicker: 'About',
      title: 'Full stack, focused on integrations and APIs',
      p1:
        'Full stack software developer focused on integrations and REST APIs, working with Node.js, TypeScript, PHP/Laravel and NestJS on production systems. On the frontend I work with Angular, Next.js, React and Material UI; on mobile, with React Native.',
      p2:
        'Experience with payments and subscriptions (Stripe and webhooks), CRM-to-billing sync (HubSpot, Pipedrive, n8n), an ERP serving 250+ users, Redis-based idempotency, hexagonal architecture and multitenancy, and cutting infrastructure costs on AWS.',
      info: {
        locationLabel: 'Location',
        locationValue: 'Garanhuns, PE — Brazil',
        emailLabel: 'Email',
        emailValue: 'jonashssantos@gmail.com',
        educationLabel: 'Education',
        educationValue: 'B.Sc. Software Engineering — UPE (2022–2026)',
        languagesLabel: 'Languages',
        languagesValue: 'PT (native) • EN (B2)',
      },
    },
    experience: {
      kicker: 'Experience',
      title: 'Professional experience',
      items: [
        {
          period: 'Feb 2026 — Present',
          company: 'Modifique Digital',
          role: 'Full Stack Software Developer',
          highlights: [
            'Integrated payments with Stripe and webhooks: product catalog and mapping, billing, subscriptions, upgrades and cancellations.',
            'Integrated HubSpot and Pipedrive with Stripe to sync data between CRM and billing; automated workflows with n8n.',
            'Built production systems with JavaScript and TypeScript serving 1000+ monthly active users, gathering requirements directly with clients.',
            'Built web interfaces with Angular, Next.js and Material UI, mobile apps with React Native and REST APIs with Node.js and Express.',
            'Integrated SMS, RCS, voice calls and digital signatures with ZapSign.',
            'Diagnosed integration failures (logs, API and webhook errors, data inconsistencies); tested endpoints with Postman and documented APIs with Swagger.',
            'Implemented business rules and optimized queries with SQL procedures; used AI agents to automate development tasks.',
          ],
          tags: ['TypeScript', 'Node.js', 'Express', 'Angular', 'Next.js', 'React Native', 'Stripe', 'HubSpot', 'Pipedrive', 'n8n', 'SQL'],
        },
        {
          period: 'Jan 2025 — Dec 2025',
          company: 'Wolf Code Solutions',
          role: 'Full Stack Software Developer',
          highlights: [
            'Built and maintained a construction-industry ERP with PHP, Laravel, React and PostgreSQL, supporting processes for 250+ employees (finance, employee management and inventory modules).',
            'Optimized queries and the application, cutting response times by more than 70%.',
            'Implemented Redis-based idempotency to prevent duplicate processing of API requests.',
            'Built a NestJS REST API with hexagonal architecture and multitenancy, focused on testability and independent module evolution.',
            'Standardized the environment with Docker and documented APIs with Swagger; GitHub and Jira in the development workflow.',
          ],
          tags: ['PHP', 'Laravel', 'React', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'Swagger'],
        },
        {
          period: 'Apr 2024 — Dec 2024',
          company: 'Freelancer',
          role: 'Backend Developer — Video Lessons Platform',
          highlights: [
            'Built the PHP, Laravel and PostgreSQL backend (REST API, playlists, users and permissions) for 150+ active users.',
            'Authentication with Laravel Sanctum and role-based authorization (RBAC); Amazon S3 for image storage.',
            'Containerized with Docker and deployed on AWS Lambda (Bref PHP), cutting hosting costs by about 50%.',
          ],
          tags: ['PHP', 'Laravel', 'PostgreSQL', 'Sanctum', 'RBAC', 'Amazon S3', 'AWS Lambda', 'Docker'],
        },
        {
          period: 'Jan 2023 — Feb 2024',
          company: 'LMTS — Multidisciplinary Social Technologies Lab (UPE/UFAPE)',
          role: 'Web Developer (PROGRAD scholarship)',
          highlights: [
            'Developed SGPA (Academic Programs Management System: internships, calls for applications, etc.) in Laravel, used by UPE and UFAPE.',
            'Database modeling, business rules and digitization of administrative processes.',
          ],
          tags: ['PHP', 'Laravel', 'MySQL'],
        },
        {
          period: 'Mar 2026 — Jul 2026',
          company: 'University of Pernambuco',
          role: 'Software Quality Teaching Assistant',
          highlights: [
            'Supported students writing papers and scientific articles and explained the theory of the Software Quality course.',
          ],
          tags: ['Software Quality'],
        },
      ],
    },
    skills: {
      kicker: 'Skills',
      title: 'Tech stack',
      groups: [
        {
          group: 'Languages & Back-end',
          items: ['JavaScript / TypeScript', 'Node.js / Express', 'NestJS', 'PHP / Laravel', 'REST APIs and webhooks', 'Hexagonal architecture, multitenancy, RBAC'],
        },
        {
          group: 'Front-end & Mobile',
          items: ['Angular', 'Next.js', 'React', 'Material UI', 'React Native'],
        },
        {
          group: 'Data & Caching',
          items: ['PostgreSQL', 'MySQL', 'SQL (procedures, optimization)', 'Redis (idempotency)'],
        },
        {
          group: 'Integrations',
          items: ['Stripe (payments and subscriptions)', 'HubSpot / Pipedrive', 'n8n', 'ZapSign', 'SMS / RCS'],
        },
        {
          group: 'Infra & DevOps',
          items: ['Docker', 'AWS (Lambda / S3)', 'Git / GitHub', 'Jira'],
        },
        {
          group: 'Quality & Tools',
          items: ['Testing', 'Software Quality', 'Postman', 'Swagger', 'AI agents'],
        },
      ],
    },
    projects: {
      kicker: 'Projects',
      title: 'Featured',
      featuredBadge: 'Featured',
      items: [
        {
          title: 'Job Hunting Automation',
          description:
            'Collects remote jobs from several sources (GitHub, Gupy, Greenhouse/Lever/Ashby, APIs and e-mail), applies filters, scores the match against the resume and generates a tailored PDF resume with LLMs, validating the output against invented data and rotating between providers. Web panel with FastAPI + HTMX, Discord alerts, deployed on a VM with systemd and Caddy.',
          tags: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'HTMX', 'LLMs', 'Typst', 'Discord'],
          repo: 'https://github.com/jonashenriquedev/automacao-vagas',
          featured: true,
        },
        {
          title: 'OpenSpeak',
          description:
            'P2P video streaming (screen, window or camera, with audio) inspired by TeamSpeak 6 streaming. Native Windows app with Qt 6/QML, WebRTC (libdatachannel) and hardware encoding with FFmpeg/NVENC, plus a web client and a Node.js server, with installer and auto-update.',
          tags: ['C++', 'Qt 6', 'QML', 'WebRTC', 'FFmpeg', 'Node.js', 'JavaScript'],
          repo: 'https://github.com/jonashenriquedev/OpenSpeak',
          featured: true,
        },
        {
          title: 'Space Blocks — Spheretest',
          description:
            "Minecraft mod (Java 1.21.1 / NeoForge) reproducing Jeija's Spheretest: a finite flat map with connected edges, drawn as a planet through an exponential projection in a shader. Typed planet generation (earth, desert, jungle, Nether...) on top of the game's native pipeline, with its own commands and UI.",
          tags: ['Java 21', 'NeoForge', 'Minecraft', 'GLSL', 'Shaders'],
          repo: 'https://github.com/jonashenriquedev/spaceblocks-spheretest',
          featured: true,
        },
        {
          title: 'Mimir Pipeline (thesis)',
          description:
            'Experimental thesis pipeline comparing fixes for SonarQube maintainability issues with and without LLM filtering, running builds and tests in isolated Git copies and generating HTML, CSV and JSON reports.',
          tags: ['Python', 'SonarQube', 'LLMs', 'Docker', 'PostgreSQL'],
          repo: 'https://github.com/jonashenriquedev/Mimir-Pipeline',
          featured: true,
        },
        {
          title: 'Orders & Inventory Management System',
          description:
            'Full-stack system for managing orders, products, and users. JWT auth, RBAC, async processing with queues/Redis, and backend tests (Pest). CI with GitHub Actions and a React + Vite + Tailwind frontend.',
          tags: ['Laravel', 'PHP', 'PostgreSQL', 'Redis', 'Horizon', 'React', 'Vite', 'Tailwind', 'JWT', 'GitHub Actions', 'Pest'],
          repo: 'https://github.com/jonashenriquedev/order-mananger-crud',
        },
        {
          title: 'TechCycle — Microservices',
          description:
            'Microservices backend for an e-waste recycling platform (collection points, rewards, marketplace and notifications) with an API Gateway, service discovery and asynchronous messaging with Kafka.',
          tags: ['Java', 'Spring Boot', 'Spring Cloud', 'Kafka', 'Microservices'],
          repo: 'https://github.com/jonashenriquedev/techcycle-integracao-sistemas-api',
        },
      ],
      contact: {
        kicker: 'Contact',
        title: "Let's talk",
        description: 'Want to discuss a project, role, or partnership? Reach me by email or LinkedIn.',
        emailCta: 'Email',
        linkedinCta: 'LinkedIn',
      },
    },
    footer: {
      rightsTemplate: '© {year} Jonas Santos. All rights reserved.',
    },
  },
}
