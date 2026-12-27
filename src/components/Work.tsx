import { useI18n } from '../i18n'

export default function Work() {
  const { t } = useI18n()

  return (
    <section id="experiencia" className="wrap section split">
      <h2>{t.work.title}</h2>
      <div>
        {t.work.jobs.map((job) => (
          <article key={job.company} className="job">
            <header>
              <h3>{job.company}</h3>
              <span>{job.period}</span>
            </header>
            <p className="role">{job.role}</p>
            <p>{job.lead}</p>
            <details>
              <summary>{t.work.more}</summary>
              <ul>
                {[...job.points, ...(job.more ?? [])].map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="stack">{job.stack}</p>
            </details>
          </article>
        ))}
      </div>
    </section>
  )
}
