import { useRef } from 'react'
import { GITHUB, repo, shot } from '../data/links'
import { useI18n } from '../i18n'

export default function Projects() {
  const { t } = useI18n()
  const reel = useRef<HTMLUListElement>(null)

  const step = (direction: 1 | -1) => {
    const list = reel.current
    const card = list?.querySelector('li')
    if (!list || !card) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollBy({ left: direction * (card.offsetWidth + 20), behavior: still ? 'auto' : 'smooth' })
  }

  return (
    <section id="projetos">
      <div className="section-head">
        <h2>{t.projects.title}</h2>
        <div className="reel-buttons">
          <button type="button" onClick={() => step(-1)} aria-label={t.projects.previous}>
            ←
          </button>
          <button type="button" onClick={() => step(1)} aria-label={t.projects.next}>
            →
          </button>
        </div>
      </div>
      <ul className="reel" ref={reel}>
        {t.projects.items.map((p) => (
          <li key={p.repo}>
            <a className="shot" href={repo(p.repo)} tabIndex={-1}>
              <img src={shot(p.image)} alt={p.alt} width={1440} height={900} loading="lazy" />
            </a>
            <h3>{p.name}</h3>
            <p>{p.text}</p>
            <p className="soft">{p.stack}</p>
            {p.demo?.access && <p className="soft">{p.demo.access}</p>}
            <div className="actions">
              {p.demo && (
                <a href={p.demo.url} aria-label={`${t.projects.demo}: ${p.name}`}>
                  {t.projects.demo}
                </a>
              )}
              <a href={repo(p.repo)} aria-label={`${t.projects.code}: ${p.name}`}>
                {t.projects.code}
              </a>
              {p.download && (
                <a href={`${repo(p.repo)}/releases/latest`} aria-label={`${t.projects.download}: ${p.name}`}>
                  {t.projects.download}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="all">
        <a href={`${GITHUB}?tab=repositories`}>{t.projects.all}</a>
      </p>
    </section>
  )
}
