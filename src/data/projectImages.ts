// Capturas de tela dos projetos, em public/projects/. A chave é o nome do
// repositório (último trecho da URL), o mesmo nos textos em PT e EN.
export type ProjectImage = { file: string; alt: { pt: string; en: string } }

export const projectImages: Record<string, ProjectImage> = {
  'automacao-vagas': {
    file: 'automacao-vagas.webp',
    alt: {
      pt: 'Painel do Automação de Vagas com vagas ordenadas por compatibilidade',
      en: 'Automação de Vagas dashboard listing jobs ranked by match score',
    },
  },
  openspeak: {
    file: 'openspeak.webp',
    alt: {
      pt: 'OpenSpeak: sala com uma transmissão P2P ao vivo sendo assistida',
      en: 'OpenSpeak: a room with a live P2P stream being watched',
    },
  },
  aeonis: {
    file: 'aeonis.webp',
    alt: {
      pt: 'Aeonis: biblioteca de sessões com linha do tempo de eventos detectados',
      en: 'Aeonis: session library with a timeline of detected events',
    },
  },
  'mimir-pipeline': {
    file: 'mimir-pipeline.webp',
    alt: {
      pt: 'Relatório HTML do Mimir Pipeline comparando as execuções',
      en: 'Mimir Pipeline HTML report comparing the runs',
    },
  },
  'scanner-app': {
    file: 'scanner-app.webp',
    alt: {
      pt: 'Tela de digitalização do Scanner com prévia do documento',
      en: 'Scanner app scan screen with document preview',
    },
  },
  'order-mananger-crud': {
    file: 'order-mananger-crud.webp',
    alt: {
      pt: 'Lista de pedidos com status no Sistema de Gestão de Pedidos',
      en: 'Order list with statuses in the Order Management System',
    },
  },
  'techcycle-integracao-sistemas-api': {
    file: 'techcycle.webp',
    alt: {
      pt: 'Painel do Eureka com os microsserviços do TechCycle registrados',
      en: 'Eureka dashboard with the TechCycle microservices registered',
    },
  },
}

export function imageFor(repo?: string): ProjectImage | undefined {
  if (!repo) return undefined
  const slug = repo.replace(/\/+$/, '').split('/').pop()?.toLowerCase() ?? ''
  return projectImages[slug]
}
