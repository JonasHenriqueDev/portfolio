import photo from '../assets/profile.jpg'
import { useI18n } from '../i18n'

export default function About() {
  const { t } = useI18n()

  return (
    <section id="sobre" className="wrap section split">
      <h2>{t.about.title}</h2>
      <div>
        <div className="bio">
          <img src={photo} alt={t.about.photoAlt} width={953} height={953} loading="lazy" />
          <p>{t.about.text}</p>
        </div>
        <dl>
          {t.about.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
