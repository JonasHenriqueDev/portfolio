import { GITHUB, repo, shot } from '../data/links'
import { useI18n } from '../i18n'

export default function Projects() {
  const { t } = useI18n()

  return (
    <section id="projetos" className="wrap section">
      <div className="section-head">
        <h2>{t.projects.title}</h2>
        <a href={`${GITHUB}?tab=repositories`}>{t.projects.all}</a>
      </div>
      <div className="grid">
        {t.projects.items.map((p) => (
          <article key={p.repo}>
            <a className="shot" href={repo(p.repo)} tabIndex={-1}>
              <img src={shot(p.image)} alt={p.alt} width={1440} height={900} loading="lazy" decoding="async" />
            </a>
            <h3>{p.name}</h3>
            <p>{p.text}</p>
            <p className="stack">{p.stack}</p>
            <div className="actions">
              <a href={repo(p.repo)} aria-label={`${t.projects.code}: ${p.name}`}>
                {t.projects.code}
              </a>
              {p.download && (
                <a href={`${repo(p.repo)}/releases/latest`} aria-label={`${t.projects.download}: ${p.name}`}>
                  {t.projects.download}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
