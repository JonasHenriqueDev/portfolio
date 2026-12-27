import { useI18n } from '../i18n'

export default function About() {
  const { t } = useI18n()

  return (
    <section id="sobre">
      <h2>{t.about.title}</h2>
      <p className="bio">{t.about.text}</p>
      <dl>
        {t.about.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
