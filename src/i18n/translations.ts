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

export type Feature = {
  name: string
  pitch: string
  body: string[]
  stack: string
  alt: string
}

export type SmallProject = {
  name: string
  repo: string
  image?: string
  text: string
  stack: string
}

export type Translations = {
  title: string
  skip: string
  nav: { work: string; projects: string; about: string; contact: string; toggle: string; toggleLabel: string }
  hero: { headline: string; intro: string; email: string; projects: string }
  planet: { alt: string; flat: string; round: string; slider: string; pause: string; play: string; note: string; noteLink: string }
  work: { title: string; more: string; less: string; jobs: Job[] }
  projects: {
    title: string
    intro: string
    code: string
    download: string
    aeonis: Feature
    openspeak: Feature
    vagas: Feature & { steps: { name: string; text: string }[] }
    othersTitle: string
    others: SmallProject[]
    all: string
  }
  buffer: {
    title: string
    idle: string
    recording: string
    saved: string
    record: string
    stop: string
    save: string
    label: string
  }
  about: {
    title: string
    paragraphs: string[]
    photoAlt: string
    facts: { label: string; text: string }[]
    factsTitle: string
    skillsTitle: string
    skills: { label: string; text: string }[]
  }
  contact: { title: string; text: string; copy: string; copied: string }
}

export const translations: Record<Locale, Translations> = {
  pt: {
    title: 'Jonas Santos, desenvolvedor full stack',
    skip: 'Ir para o conteúdo',
    nav: {
      work: 'Trabalho',
      projects: 'Projetos',
      about: 'Sobre',
      contact: 'Contato',
      toggle: 'EN',
      toggleLabel: 'Switch to English',
    },
    hero: {
      headline: 'Faço sistemas conversarem entre si.',
      intro:
        'Sou Jonas Santos, desenvolvedor full stack em Garanhuns, Pernambuco. Há mais de três anos ligo pagamentos, CRMs e APIs em sistemas que estão em produção.',
      email: 'Me mande um email',
      projects: 'Ver projetos',
    },
    planet: {
      alt: 'Planeta feito de blocos, com colinas verdes, um lago e uma cidadezinha de telhados vermelhos',
      flat: 'Mapa',
      round: 'Planeta',
      slider: 'Curvatura do mundo, de mapa plano a planeta',
      pause: 'Pausar',
      play: 'Girar',
      note: 'Este mundo é um mapa plano, dobrado na placa de vídeo. A ideia vem do',
      noteLink: 'meu mod de Minecraft',
    },
    work: {
      title: 'Trabalho',
      more: 'Ver mais',
      less: 'Ver menos',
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
    projects: {
      title: 'Projetos',
      intro: 'O que eu construo fora do trabalho, de gravador de gameplay a planeta no Minecraft.',
      code: 'Código no GitHub',
      download: 'Baixar para Windows',
      aeonis: {
        name: 'Aeonis',
        pitch: 'Gravador de gameplay que não pesa no jogo.',
        body: [
          'Grava partidas no Windows sem conta, nuvem ou telemetria. O quadro é capturado e codificado sem sair da placa de vídeo.',
          'Em League of Legends e Counter-Strike 2, ele lê as APIs locais dos jogos e marca abates e objetivos na linha do tempo.',
        ],
        stack: 'C++20, Qt 6, Direct3D 11, FFmpeg, WASAPI',
        alt: 'Aeonis com uma partida aberta e os eventos detectados na linha do tempo',
      },
      openspeak: {
        name: 'OpenSpeak',
        pitch: 'Transmissão de tela entre amigos, no seu próprio servidor.',
        body: [
          'Tela, janela ou câmera com áudio, direto de um computador para o outro. Se a plateia cresce, um servidor SFU distribui o vídeo e alivia quem transmite.',
          'Tem app nativo para Windows com atualização automática, cliente web e um modo sem servidor nenhum, pelo Tailscale.',
        ],
        stack: 'C++20, Qt 6, WebRTC, FFmpeg, Node.js',
        alt: 'OpenSpeak com uma sala aberta e uma transmissão ao vivo sendo assistida',
      },
      vagas: {
        name: 'Automação de Vagas',
        pitch: 'Um currículo sob medida para cada vaga, sem inventar nada.',
        body: [
          'Modelos de linguagem exageram. Aqui eles só selecionam e reescrevem o que já existe no currículo, e um validador descarta qualquer tecnologia ou número que não esteja no original.',
        ],
        steps: [
          { name: 'Coleta', text: 'Busca vagas das últimas 24 horas em portais, GitHub e email.' },
          { name: 'Filtra', text: 'Remove repetidas e as que não servem.' },
          { name: 'Pontua', text: 'Compara os requisitos com o currículo.' },
          { name: 'Escreve', text: 'A LLM adapta o texto, sem ver dados pessoais.' },
          { name: 'Confere', text: 'O validador corta o que não for verdade.' },
        ],
        stack: 'Python, FastAPI, SQLAlchemy, HTMX, Typst',
        alt: 'Painel com vagas ordenadas por compatibilidade com o currículo',
      },
      othersTitle: 'Outros projetos',
      others: [
        {
          name: 'Space Blocks',
          repo: 'spaceblocks-spheretest',
          image: '../planet.webp',
          text: 'Mod de Minecraft que desenha um mapa plano e finito como planeta, com uma projeção exponencial em shader. Reproduz o Spheretest, de Jeija.',
          stack: 'Java 21, NeoForge, GLSL',
        },
        {
          name: 'Scanner',
          repo: 'scanner-app',
          image: 'scanner-app.webp',
          text: 'Transforma um scanner USB ligado a um Raspberry Pi em app de celular, com OCR e acesso de qualquer lugar.',
          stack: 'TypeScript, React, PWA, Caddy',
        },
        {
          name: 'Mimir Pipeline',
          repo: 'Mimir-Pipeline',
          image: 'mimir-pipeline.webp',
          text: 'Meu TCC. Compara correções de código sugeridas a partir do SonarQube, com e sem filtragem por LLM.',
          stack: 'Python, SonarQube, Docker',
        },
        {
          name: 'Default Map',
          repo: 'deadlock-default-map',
          image: 'default-map.webp',
          text: 'Mod de Deadlock que tira a neve do mapa de Natal e mantém as estruturas novas. Cada parte liga e desliga sozinha.',
          stack: 'C#, .NET Framework',
        },
        {
          name: 'Pedidos e Estoque',
          repo: 'order-mananger-crud',
          image: 'order-mananger-crud.webp',
          text: 'Gestão de pedidos em que filas baixam o estoque em segundo plano, com permissões por perfil.',
          stack: 'Laravel, PostgreSQL, Redis, React',
        },
        {
          name: 'TechCycle',
          repo: 'techcycle-integracao-sistemas-api',
          image: 'techcycle.webp',
          text: 'Reciclagem de eletrônicos em microsserviços que se avisam por Kafka, atrás de um gateway.',
          stack: 'Java, Spring Cloud, Kafka',
        },
      ],
      all: 'Todos os repositórios',
    },
    buffer: {
      title: 'Como ele salva o que já aconteceu',
      idle: 'O vídeo é gravado em pedaços de 2 segundos. Os 15 mais novos ficam guardados e o resto é descartado. Comece a gravar.',
      recording: 'Os pedaços verdes são os últimos 30 segundos. Aconteceu algo bom? Salve.',
      saved: 'Clipe salvo. Os pedaços são só emendados, sem codificar de novo, e por isso leva cerca de 0,25 s.',
      record: 'Gravar',
      stop: 'Parar',
      save: 'Salvar os últimos 30 s',
      label: 'Demonstração do buffer de replay',
    },
    about: {
      title: 'Sobre',
      paragraphs: [
        'Comecei em 2023, num laboratório da universidade, digitalizando processos administrativos. Desde então trabalho principalmente no ponto em que um sistema encontra outro: o pagamento que precisa virar assinatura, o contato do CRM que precisa virar cobrança.',
        'Fora do expediente vou para o outro extremo, com vídeo, placa de vídeo e C++. Um lado me ensina a cuidar de regra de negócio, o outro a respeitar cada milissegundo.',
      ],
      photoAlt: 'Foto de Jonas Santos',
      facts: [
        { label: 'Formação', text: 'Engenharia de Software na UPE, 2022 a 2026' },
        { label: 'Artigo', text: 'Coautor de “Avaliação de Qualidade de Código em Projetos Open Source”, XVII Computer on the Beach, 2026' },
        { label: 'Monitoria', text: 'Qualidade de Software na UPE, março a julho de 2026' },
        { label: 'Idiomas', text: 'Português nativo e inglês B2' },
      ],
      factsTitle: 'Formação e idiomas',
      skillsTitle: 'Com o que trabalho',
      skills: [
        { label: 'Backend', text: 'Node.js, TypeScript, NestJS, Express, PHP, Laravel, Python, FastAPI' },
        { label: 'Frontend e mobile', text: 'React, Next.js, Angular, Material UI, React Native' },
        { label: 'Dados', text: 'PostgreSQL, SQL Server, MySQL, Redis' },
        { label: 'Integrações', text: 'Stripe, Asaas, HubSpot, Pipedrive, n8n, ZapSign, OAuth 2.0, webhooks' },
        { label: 'Infraestrutura', text: 'AWS, Docker, GitHub Actions, Linux, Caddy' },
        { label: 'Desktop e vídeo', text: 'C++20, Qt 6, Direct3D 11, FFmpeg, WebRTC' },
      ],
    },
    contact: {
      title: 'Tem um sistema que precisa falar com outro?',
      text: 'Me conte o que você está construindo. Vale para vaga, projeto ou só trocar ideia.',
      copy: 'Copiar email',
      copied: 'Email copiado',
    },
  },
  en: {
    title: 'Jonas Santos, full stack developer',
    skip: 'Skip to content',
    nav: {
      work: 'Work',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
      toggle: 'PT',
      toggleLabel: 'Mudar para português',
    },
    hero: {
      headline: 'I get systems talking to each other.',
      intro:
        'I’m Jonas Santos, a full stack developer in Garanhuns, Brazil. For over three years I’ve been connecting payments, CRMs and APIs in systems running in production.',
      email: 'Send me an email',
      projects: 'See projects',
    },
    planet: {
      alt: 'A planet made of blocks, with green hills, a lake and a small town with red roofs',
      flat: 'Map',
      round: 'Planet',
      slider: 'World curvature, from flat map to planet',
      pause: 'Pause',
      play: 'Spin',
      note: 'This world is a flat map, bent on the graphics card. The idea comes from',
      noteLink: 'my Minecraft mod',
    },
    work: {
      title: 'Work',
      more: 'Show more',
      less: 'Show less',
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
    projects: {
      title: 'Projects',
      intro: 'What I build outside work, from a gameplay recorder to planets in Minecraft.',
      code: 'Code on GitHub',
      download: 'Download for Windows',
      aeonis: {
        name: 'Aeonis',
        pitch: 'A gameplay recorder that stays out of the game’s way.',
        body: [
          'It records matches on Windows with no account, cloud or telemetry. Frames are captured and encoded without leaving the graphics card.',
          'In League of Legends and Counter-Strike 2, it reads the games’ local APIs and marks kills and objectives on the timeline.',
        ],
        stack: 'C++20, Qt 6, Direct3D 11, FFmpeg, WASAPI',
        alt: 'Aeonis with a match open and detected events on the timeline',
      },
      openspeak: {
        name: 'OpenSpeak',
        pitch: 'Screen sharing with friends, on your own server.',
        body: [
          'Screen, window or camera with audio, straight from one computer to another. When the audience grows, an SFU server distributes the video and takes the load off the streamer.',
          'It has a native Windows app with automatic updates, a web client and a mode with no server at all, over Tailscale.',
        ],
        stack: 'C++20, Qt 6, WebRTC, FFmpeg, Node.js',
        alt: 'OpenSpeak with a room open and a live stream being watched',
      },
      vagas: {
        name: 'Automação de Vagas',
        pitch: 'A tailored résumé for every job, with nothing made up.',
        body: [
          'Language models exaggerate. Here they only select and reword what is already in the résumé, and a validator throws out any technology or number that isn’t in the original.',
        ],
        steps: [
          { name: 'Collect', text: 'Finds jobs from the last 24 hours on boards, GitHub and email.' },
          { name: 'Filter', text: 'Removes duplicates and poor fits.' },
          { name: 'Score', text: 'Compares requirements with the résumé.' },
          { name: 'Write', text: 'The LLM adapts the text without seeing personal data.' },
          { name: 'Check', text: 'The validator cuts anything untrue.' },
        ],
        stack: 'Python, FastAPI, SQLAlchemy, HTMX, Typst',
        alt: 'Dashboard listing jobs ranked by how well they match the résumé',
      },
      othersTitle: 'More projects',
      others: [
        {
          name: 'Space Blocks',
          repo: 'spaceblocks-spheretest',
          image: '../planet.webp',
          text: 'A Minecraft mod that draws a flat, finite map as a planet, using an exponential projection in a shader. It reproduces Jeija’s Spheretest.',
          stack: 'Java 21, NeoForge, GLSL',
        },
        {
          name: 'Scanner',
          repo: 'scanner-app',
          image: 'scanner-app.webp',
          text: 'Turns a USB scanner plugged into a Raspberry Pi into a phone app, with OCR and access from anywhere.',
          stack: 'TypeScript, React, PWA, Caddy',
        },
        {
          name: 'Mimir Pipeline',
          repo: 'Mimir-Pipeline',
          image: 'mimir-pipeline.webp',
          text: 'My undergraduate thesis. It compares code fixes suggested from SonarQube findings, with and without LLM filtering.',
          stack: 'Python, SonarQube, Docker',
        },
        {
          name: 'Default Map',
          repo: 'deadlock-default-map',
          image: 'default-map.webp',
          text: 'A Deadlock mod that removes the snow from the Christmas map and keeps the new structures. Each part switches on or off separately.',
          stack: 'C#, .NET Framework',
        },
        {
          name: 'Orders and Inventory',
          repo: 'order-mananger-crud',
          image: 'order-mananger-crud.webp',
          text: 'Order management where queues update stock in the background, with role-based permissions.',
          stack: 'Laravel, PostgreSQL, Redis, React',
        },
        {
          name: 'TechCycle',
          repo: 'techcycle-integracao-sistemas-api',
          image: 'techcycle.webp',
          text: 'Electronics recycling built as microservices that notify each other over Kafka, behind a gateway.',
          stack: 'Java, Spring Cloud, Kafka',
        },
      ],
      all: 'All repositories',
    },
    buffer: {
      title: 'How it saves what already happened',
      idle: 'Video is recorded in 2-second pieces. The newest 15 are kept and the rest are thrown away. Start recording.',
      recording: 'The green pieces are the last 30 seconds. Something good happened? Save it.',
      saved: 'Clip saved. The pieces are simply joined, with no re-encoding, which is why it takes about 0.25 s.',
      record: 'Record',
      stop: 'Stop',
      save: 'Save the last 30 s',
      label: 'Replay buffer demo',
    },
    about: {
      title: 'About',
      paragraphs: [
        'I started in 2023, in a university lab, digitizing administrative processes. Since then I’ve mostly worked where one system meets another: the payment that has to become a subscription, the CRM contact that has to become an invoice.',
        'Off the clock I go to the other extreme, with video, graphics cards and C++. One side teaches me to take care of business rules, the other to respect every millisecond.',
      ],
      photoAlt: 'Photo of Jonas Santos',
      facts: [
        { label: 'Education', text: 'Software Engineering at UPE, 2022 to 2026' },
        { label: 'Paper', text: 'Co-author of “Avaliação de Qualidade de Código em Projetos Open Source” (code quality in open source projects), XVII Computer on the Beach, 2026' },
        { label: 'Teaching', text: 'Software Quality teaching assistant at UPE, March to July 2026' },
        { label: 'Languages', text: 'Native Portuguese and B2 English' },
      ],
      factsTitle: 'Education and languages',
      skillsTitle: 'What I work with',
      skills: [
        { label: 'Backend', text: 'Node.js, TypeScript, NestJS, Express, PHP, Laravel, Python, FastAPI' },
        { label: 'Frontend and mobile', text: 'React, Next.js, Angular, Material UI, React Native' },
        { label: 'Data', text: 'PostgreSQL, SQL Server, MySQL, Redis' },
        { label: 'Integrations', text: 'Stripe, Asaas, HubSpot, Pipedrive, n8n, ZapSign, OAuth 2.0, webhooks' },
        { label: 'Infrastructure', text: 'AWS, Docker, GitHub Actions, Linux, Caddy' },
        { label: 'Desktop and video', text: 'C++20, Qt 6, Direct3D 11, FFmpeg, WebRTC' },
      ],
    },
    contact: {
      title: 'Got a system that needs to talk to another?',
      text: 'Tell me what you’re building. A job, a project or just a chat, all welcome.',
      copy: 'Copy email',
      copied: 'Email copied',
    },
  },
}
