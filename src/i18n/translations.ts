export type Locale = 'pt' | 'en'

export type Job = {
  period: string
  company: string
  role: string
  lead: string
  points: string[]
  more?: string[]
  stack: string
}

export type Project = {
  name: string
  repo: string
  image: string
  text: string
  stack: string
  alt: string
  download?: boolean
}

export type Message = { from: number; to: number; text: string }

export type Translations = {
  title: string
  skip: string
  nav: { projects: string; work: string; about: string; contact: string; toggle: string; toggleLabel: string }
  hero: { headline: string; intro: string; email: string }
  flow: {
    title: string
    lanes: string[]
    first: Message[]
    again: Message[]
    firstResult: string
    againResult: string
    running: string
    pay: string
    repeat: string
    note: string
  }
  projects: { title: string; code: string; download: string; all: string; items: Project[] }
  work: { title: string; more: string; jobs: Job[] }
  about: { title: string; text: string; photoAlt: string; facts: { label: string; text: string }[] }
  contact: { title: string; text: string; copy: string; copied: string }
}

export const translations: Record<Locale, Translations> = {
  pt: {
    title: 'Jonas Santos, desenvolvedor full stack',
    skip: 'Ir para o conteúdo',
    nav: {
      projects: 'Projetos',
      work: 'Experiência',
      about: 'Sobre',
      contact: 'Contato',
      toggle: 'EN',
      toggleLabel: 'Switch to English',
    },
    hero: {
      headline: 'Desenvolvedor full stack, com foco em integrações e APIs.',
      intro: 'Conecto pagamentos, CRMs e sistemas internos com Node.js, TypeScript e Laravel. São mais de três anos de experiência com software em produção.',
      email: 'Entrar em contato',
    },
    flow: {
      title: 'Um pagamento, quatro sistemas',
      lanes: ['Stripe', 'API', 'Redis', 'CRM'],
      first: [
        { from: 0, to: 1, text: 'Pagamento aprovado' },
        { from: 1, to: 2, text: 'Já vi este evento?' },
        { from: 2, to: 1, text: 'Não, é novo' },
        { from: 1, to: 3, text: 'Atualiza o cliente' },
        { from: 1, to: 0, text: 'Recebido' },
      ],
      again: [
        { from: 0, to: 1, text: 'O mesmo pagamento' },
        { from: 1, to: 2, text: 'Já vi este evento?' },
        { from: 2, to: 1, text: 'Sim, já processado' },
        { from: 1, to: 0, text: 'Recebido, nada a fazer' },
      ],
      firstResult: 'Cliente atualizado no CRM.',
      againResult: 'Aviso repetido ignorado. Nada foi duplicado.',
      running: 'Processando…',
      pay: 'Novo pagamento',
      repeat: 'Enviar de novo',
      note: 'Simulação',
    },
    projects: {
      title: 'Projetos',
      code: 'Código',
      download: 'Baixar',
      all: 'Ver todos no GitHub',
      items: [
        {
          name: 'Aeonis',
          repo: 'aeonis',
          image: 'aeonis.webp',
          text: 'Gravador de partidas para Windows, sem conta nem nuvem. A captura e a codificação acontecem na placa de vídeo, e as jogadas importantes de League of Legends e Counter-Strike 2 são marcadas sozinhas.',
          stack: 'C++20, Qt 6, Direct3D 11, FFmpeg',
          alt: 'Aeonis com uma partida aberta e os eventos na linha do tempo',
          download: true,
        },
        {
          name: 'OpenSpeak',
          repo: 'OpenSpeak',
          image: 'openspeak.webp',
          text: 'Transmissão de tela, janela ou câmera direto entre computadores, com servidor próprio para plateias maiores.',
          stack: 'C++20, Qt 6, WebRTC, Node.js',
          alt: 'OpenSpeak com uma transmissão ao vivo',
          download: true,
        },
        {
          name: 'Scanner',
          repo: 'scanner-app',
          image: 'scanner-app.webp',
          text: 'Digitaliza pelo celular, de qualquer lugar, num scanner USB ligado a um Raspberry Pi. Gera PDF de várias páginas com OCR.',
          stack: 'TypeScript, React, PWA, Caddy',
          alt: 'Tela de digitalização com prévia do documento',
        },
        {
          name: 'Pedidos e Estoque',
          repo: 'order-mananger-crud',
          image: 'order-mananger-crud.webp',
          text: 'Gestão de pedidos com filas que atualizam o estoque em segundo plano e permissões por perfil.',
          stack: 'Laravel, PostgreSQL, Redis, React',
          alt: 'Lista de pedidos com status',
        },
        {
          name: 'TechCycle',
          repo: 'techcycle-integracao-sistemas-api',
          image: 'techcycle.webp',
          text: 'Backend de reciclagem de eletrônicos dividido em microsserviços que se comunicam por Kafka.',
          stack: 'Java, Spring Cloud, Kafka',
          alt: 'Microsserviços registrados no Eureka',
        },
        {
          name: 'Mimir Pipeline',
          repo: 'Mimir-Pipeline',
          image: 'mimir-pipeline.webp',
          text: 'Meu TCC: compara correções de código a partir do SonarQube, com e sem filtragem por LLM.',
          stack: 'Python, SonarQube, Docker',
          alt: 'Relatório de demonstração do Mimir Pipeline',
        },
      ],
    },
    work: {
      title: 'Experiência',
      more: 'Detalhes',
      jobs: [
        {
          period: 'fev 2026 até hoje',
          company: 'Modifique Digital',
          role: 'Desenvolvedor full stack',
          lead: 'Cuido da ligação entre venda e cobrança em sistemas com mais de mil usuários ativos por mês.',
          points: [
            'Pagamentos com Stripe e Asaas: catálogo, assinaturas, upgrades, cancelamentos e webhooks.',
            'HubSpot e Pipedrive sincronizados com a cobrança, via OAuth 2.0 e automações em n8n.',
            'Arquitetura multitenant para sistemas multiempresa e adequação à LGPD.',
          ],
          more: [
            'Telas novas e refatoração em dois sistemas em produção, com Angular, Next.js e React.',
            'Integrações com SMS, RCS, chamadas de voz e assinatura digital (ZapSign).',
            'Procedures, views e otimização de consultas no SQL Server.',
            'Diagnóstico de falhas entre APIs e webhooks, e levantamento de requisitos direto com clientes.',
            'LLMs integradas a formulários.',
          ],
          stack: 'TypeScript, Node.js, Express, Angular, Next.js, React Native, SQL Server, AWS',
        },
        {
          period: 'jan a dez 2025',
          company: 'Wolf Code Solutions',
          role: 'Desenvolvedor full stack',
          lead: 'ERP para construção civil, usado por mais de 250 funcionários em finanças, equipe e estoque.',
          points: [
            'Tempo de resposta mais de 70% menor depois de otimizar consultas e aplicação.',
            'Idempotência com Redis, para uma requisição repetida não ser processada duas vezes.',
            'API em NestJS com arquitetura hexagonal e multitenancy.',
          ],
          more: [
            'Testes com PHPUnit, CI/CD no GitHub Actions e deploy na AWS com logs e alertas.',
            'Ambiente padronizado com Docker e APIs documentadas com Swagger.',
          ],
          stack: 'PHP, Laravel, React, NestJS, PostgreSQL, Redis, Docker, AWS',
        },
        {
          period: 'abr a dez 2024',
          company: 'Freelancer',
          role: 'Desenvolvedor backend',
          lead: 'Backend de uma plataforma de videoaulas com mais de 150 usuários ativos.',
          points: [
            'Hospedagem cerca de 50% mais barata ao migrar o Laravel para AWS Lambda, com Bref.',
            'Login com Sanctum, permissões por perfil e imagens no S3.',
          ],
          stack: 'PHP, Laravel, PostgreSQL, AWS Lambda, S3, Docker',
        },
        {
          period: 'jan 2023 a fev 2024',
          company: 'LMTS, laboratório da UPE e UFAPE',
          role: 'Desenvolvedor web, bolsista',
          lead: 'Sistema de estágios, editais e programas acadêmicos usado pelas duas universidades.',
          points: ['Modelagem do banco, regras de negócio e digitalização de processos administrativos.'],
          stack: 'PHP, Laravel, MySQL',
        },
      ],
    },
    about: {
      title: 'Sobre',
      text: 'Moro em Garanhuns, Pernambuco, e trabalho com desenvolvimento web desde 2023. Hoje estou na Modifique Digital, com integrações de pagamento e CRM. Antes, passei por um ERP para construção civil e pelo backend de uma plataforma de videoaulas.',
      photoAlt: 'Foto de Jonas Santos',
      facts: [
        { label: 'Formação', text: 'Engenharia de Software, UPE, 2022 a 2026' },
        { label: 'Publicação', text: 'Coautor de “Avaliação de Qualidade de Código em Projetos Open Source”, Computer on the Beach, 2026' },
        { label: 'Monitoria', text: 'Qualidade de Software, UPE, março a julho de 2026' },
        { label: 'Idiomas', text: 'Português nativo e inglês B2' },
        { label: 'Backend', text: 'Node.js, TypeScript, NestJS, Express, PHP, Laravel, Python' },
        { label: 'Frontend', text: 'React, Next.js, Angular, Material UI, React Native' },
        { label: 'Dados', text: 'PostgreSQL, SQL Server, MySQL, Redis' },
        { label: 'Integrações', text: 'Stripe, Asaas, HubSpot, Pipedrive, n8n, ZapSign, OAuth 2.0' },
        { label: 'Infraestrutura', text: 'AWS, Docker, GitHub Actions, Linux, Caddy' },
      ],
    },
    contact: {
      title: 'Vamos conversar',
      text: 'Estou disponível por email e LinkedIn.',
      copy: 'Copiar email',
      copied: 'Copiado',
    },
  },
  en: {
    title: 'Jonas Santos, full stack developer',
    skip: 'Skip to content',
    nav: {
      projects: 'Projects',
      work: 'Experience',
      about: 'About',
      contact: 'Contact',
      toggle: 'PT',
      toggleLabel: 'Mudar para português',
    },
    hero: {
      headline: 'Full stack developer focused on integrations and APIs.',
      intro: 'I connect payments, CRMs and internal systems with Node.js, TypeScript and Laravel. Over three years of experience with software in production.',
      email: 'Get in touch',
    },
    flow: {
      title: 'One payment, four systems',
      lanes: ['Stripe', 'API', 'Redis', 'CRM'],
      first: [
        { from: 0, to: 1, text: 'Payment approved' },
        { from: 1, to: 2, text: 'Seen this event?' },
        { from: 2, to: 1, text: 'No, it’s new' },
        { from: 1, to: 3, text: 'Update the customer' },
        { from: 1, to: 0, text: 'Received' },
      ],
      again: [
        { from: 0, to: 1, text: 'The same payment' },
        { from: 1, to: 2, text: 'Seen this event?' },
        { from: 2, to: 1, text: 'Yes, already done' },
        { from: 1, to: 0, text: 'Received, nothing to do' },
      ],
      firstResult: 'Customer updated in the CRM.',
      againResult: 'Repeated notice ignored. Nothing was duplicated.',
      running: 'Processing…',
      pay: 'New payment',
      repeat: 'Send it again',
      note: 'Simulation',
    },
    projects: {
      title: 'Projects',
      code: 'Code',
      download: 'Download',
      all: 'See all on GitHub',
      items: [
        {
          name: 'Aeonis',
          repo: 'aeonis',
          image: 'aeonis.webp',
          text: 'A match recorder for Windows, with no account or cloud. Capture and encoding happen on the graphics card, and key plays in League of Legends and Counter-Strike 2 are marked automatically.',
          stack: 'C++20, Qt 6, Direct3D 11, FFmpeg',
          alt: 'Aeonis with a match open and events on the timeline',
          download: true,
        },
        {
          name: 'OpenSpeak',
          repo: 'OpenSpeak',
          image: 'openspeak.webp',
          text: 'Screen, window or camera streaming straight between computers, with a self-hosted server for larger audiences.',
          stack: 'C++20, Qt 6, WebRTC, Node.js',
          alt: 'OpenSpeak with a live stream',
          download: true,
        },
        {
          name: 'Scanner',
          repo: 'scanner-app',
          image: 'scanner-app.webp',
          text: 'Scans from a phone, anywhere, on a USB scanner plugged into a Raspberry Pi. Produces multi-page PDFs with OCR.',
          stack: 'TypeScript, React, PWA, Caddy',
          alt: 'Scan screen with document preview',
        },
        {
          name: 'Orders and Inventory',
          repo: 'order-mananger-crud',
          image: 'order-mananger-crud.webp',
          text: 'Order management with queues that update stock in the background and role-based permissions.',
          stack: 'Laravel, PostgreSQL, Redis, React',
          alt: 'Order list with statuses',
        },
        {
          name: 'TechCycle',
          repo: 'techcycle-integracao-sistemas-api',
          image: 'techcycle.webp',
          text: 'Electronics recycling backend split into microservices that communicate over Kafka.',
          stack: 'Java, Spring Cloud, Kafka',
          alt: 'Microservices registered in Eureka',
        },
        {
          name: 'Mimir Pipeline',
          repo: 'Mimir-Pipeline',
          image: 'mimir-pipeline.webp',
          text: 'My undergraduate thesis: compares code fixes from SonarQube findings, with and without LLM filtering.',
          stack: 'Python, SonarQube, Docker',
          alt: 'Mimir Pipeline demo report',
        },
      ],
    },
    work: {
      title: 'Experience',
      more: 'Details',
      jobs: [
        {
          period: 'Feb 2026 to now',
          company: 'Modifique Digital',
          role: 'Full stack developer',
          lead: 'I look after the link between sales and billing in systems with over a thousand monthly active users.',
          points: [
            'Payments with Stripe and Asaas: catalog, subscriptions, upgrades, cancellations and webhooks.',
            'HubSpot and Pipedrive kept in sync with billing, through OAuth 2.0 and n8n automations.',
            'Multi-tenant architecture for multi-company systems, and compliance with Brazil’s data protection law.',
          ],
          more: [
            'New screens and refactoring across two production systems, with Angular, Next.js and React.',
            'Integrations with SMS, RCS, voice calls and digital signatures (ZapSign).',
            'Stored procedures, views and query tuning in SQL Server.',
            'Tracing failures between APIs and webhooks, and gathering requirements directly with clients.',
            'LLMs integrated into forms.',
          ],
          stack: 'TypeScript, Node.js, Express, Angular, Next.js, React Native, SQL Server, AWS',
        },
        {
          period: 'Jan to Dec 2025',
          company: 'Wolf Code Solutions',
          role: 'Full stack developer',
          lead: 'A construction ERP used by over 250 employees for finance, staff and inventory.',
          points: [
            'Response times cut by more than 70% after tuning queries and the application.',
            'Idempotency with Redis, so a repeated request is never processed twice.',
            'A NestJS API with hexagonal architecture and multi-tenancy.',
          ],
          more: [
            'Tests with PHPUnit, CI/CD on GitHub Actions and AWS deploys with logs and alerts.',
            'A standard Docker environment and APIs documented with Swagger.',
          ],
          stack: 'PHP, Laravel, React, NestJS, PostgreSQL, Redis, Docker, AWS',
        },
        {
          period: 'Apr to Dec 2024',
          company: 'Freelance',
          role: 'Backend developer',
          lead: 'Backend for a video course platform with over 150 active users.',
          points: [
            'Hosting costs cut by about 50% by moving Laravel to AWS Lambda with Bref.',
            'Sanctum login, role-based permissions and images on S3.',
          ],
          stack: 'PHP, Laravel, PostgreSQL, AWS Lambda, S3, Docker',
        },
        {
          period: 'Jan 2023 to Feb 2024',
          company: 'LMTS, a UPE and UFAPE lab',
          role: 'Web developer, scholarship',
          lead: 'A system for internships, calls and academic programs used by both universities.',
          points: ['Database modeling, business rules and digitizing administrative processes.'],
          stack: 'PHP, Laravel, MySQL',
        },
      ],
    },
    about: {
      title: 'About',
      text: 'I live in Garanhuns, Brazil, and have worked in web development since 2023. I’m currently at Modifique Digital, working on payment and CRM integrations. Before that, I worked on a construction ERP and on the backend of a video course platform.',
      photoAlt: 'Photo of Jonas Santos',
      facts: [
        { label: 'Education', text: 'Software Engineering, UPE, 2022 to 2026' },
        { label: 'Publication', text: 'Co-author of “Avaliação de Qualidade de Código em Projetos Open Source” (code quality in open source projects), Computer on the Beach, 2026' },
        { label: 'Teaching', text: 'Software Quality assistant, UPE, March to July 2026' },
        { label: 'Languages', text: 'Native Portuguese and B2 English' },
        { label: 'Backend', text: 'Node.js, TypeScript, NestJS, Express, PHP, Laravel, Python' },
        { label: 'Frontend', text: 'React, Next.js, Angular, Material UI, React Native' },
        { label: 'Data', text: 'PostgreSQL, SQL Server, MySQL, Redis' },
        { label: 'Integrations', text: 'Stripe, Asaas, HubSpot, Pipedrive, n8n, ZapSign, OAuth 2.0' },
        { label: 'Infrastructure', text: 'AWS, Docker, GitHub Actions, Linux, Caddy' },
      ],
    },
    contact: {
      title: 'Let’s talk',
      text: 'You can reach me by email or on LinkedIn.',
      copy: 'Copy email',
      copied: 'Copied',
    },
  },
}
