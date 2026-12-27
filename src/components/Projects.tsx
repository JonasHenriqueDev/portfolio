import type { ReactNode } from 'react'
import { GITHUB, repo, shot } from '../data/links'
import { useI18n } from '../i18n'
import type { Feature } from '../i18n'
import ReplayBuffer from './ReplayBuffer'

function Story({ item, name, children }: { item: Feature; name: string; children?: ReactNode }) {
  const { t } = useI18n()
  return (
    <div className="story">
      <h3>{item.name}</h3>
      <p className="pitch">{item.pitch}</p>
      {item.body.map((text) => (
        <p key={text}>{text}</p>
      ))}
      <p className="stack">{item.stack}</p>
      <div className="actions">
        {children}
        <a href={repo(name)}>{t.projects.code}</a>
      </div>
    </div>
  )
}

function Shot({ file, alt, width = 1440, height = 900 }: { file: string; alt: string; width?: number; height?: number }) {
  return (
    <a className="shot" href={shot(file)}>
      <img src={shot(file)} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </a>
  )
}

export default function Projects() {
  const { t } = useI18n()
  const { aeonis, openspeak, vagas } = t.projects

  return (
    <section id="projetos">
      <div className="wrap section projects-head">
        <h2>{t.projects.title}</h2>
        <p>{t.projects.intro}</p>
      </div>

      <article className="band night">
        <div className="wrap">
          <Shot file="aeonis.webp" alt={aeonis.alt} />
          <div className="two">
            <Story item={aeonis} name="aeonis">
              <a className="button" href={`${repo('aeonis')}/releases/latest`}>
                {t.projects.download}
              </a>
            </Story>
            <ReplayBuffer />
          </div>
        </div>
      </article>

      <article className="band sky">
        <div className="wrap aside">
          <Story item={openspeak} name="OpenSpeak">
            <a className="button" href={`${repo('OpenSpeak')}/releases/latest`}>
              {t.projects.download}
            </a>
          </Story>
          <Shot file="openspeak.webp" alt={openspeak.alt} />
        </div>
      </article>

      <article className="band clay">
        <div className="wrap">
          <div className="aside flip">
            <Shot file="automacao-vagas-lista.webp" alt={vagas.alt} width={945} height={573} />
            <Story item={vagas} name="automacao-vagas" />
          </div>
          <ol className="steps">
            {vagas.steps.map((step) => (
              <li key={step.name}>
                <strong>{step.name}</strong>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </article>

      <div className="wrap section">
        <h3 className="others-title">{t.projects.othersTitle}</h3>
        <ul className="others">
          {t.projects.others.map((p) => (
            <li key={p.repo}>
              <a href={repo(p.repo)}>{p.name}</a>
              <p>{p.text}</p>
              <p className="stack">{p.stack}</p>
              {p.image && <img src={shot(p.image)} alt="" loading="lazy" width={1440} height={900} />}
            </li>
          ))}
        </ul>
        <p className="all">
          <a href={`${GITHUB}?tab=repositories`}>{t.projects.all}</a>
        </p>
      </div>
    </section>
  )
}
