import { useI18n } from '../i18n'

export default function Work() {
  const { t } = useI18n()

  return (
    <section id="trabalho" className="wrap section">
      <h2>{t.work.title}</h2>
      {t.work.jobs.map((job) => (
        <article key={job.company} className="job">
          <div className="job-who">
            <h3>{job.company}</h3>
            <p>{job.role}</p>
            <p>{job.period}</p>
          </div>
          <div className="job-what">
            <p className="job-lead">{job.lead}</p>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {job.more && (
              <details>
                <summary>
                  <span className="when-closed">{t.work.more}</span>
                  <span className="when-open">{t.work.less}</span>
                </summary>
                <ul>
                  {job.more.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </details>
            )}
            <p className="stack">{job.stack}</p>
          </div>
        </article>
      ))}
    </section>
  )
}
