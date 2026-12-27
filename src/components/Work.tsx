import { useI18n } from '../i18n'

export default function Work() {
  const { t } = useI18n()

  return (
    <section id="experiencia">
      <h2>{t.work.title}</h2>
      {t.work.jobs.map((job) => (
        <article key={job.company} className="job">
          <h3>{job.company}</h3>
          <div>
            <p className="gold">{job.period}</p>
            <p className="soft">{job.role}</p>
            <p className="lead">{job.lead}</p>
            <details>
              <summary>{t.work.more}</summary>
              <ul>
                {[...job.points, ...(job.more ?? [])].map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="soft">{job.stack}</p>
            </details>
          </div>
        </article>
      ))}
    </section>
  )
}
