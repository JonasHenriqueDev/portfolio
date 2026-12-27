import photo from '../assets/profile.jpg'
import { useI18n } from '../i18n'

function Rows({ items }: { items: { label: string; text: string }[] }) {
  return (
    <dl>
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function About() {
  const { t } = useI18n()

  return (
    <section id="sobre" className="about">
      <div className="wrap section">
        <h2>{t.about.title}</h2>
        <div className="about-grid">
          <img src={photo} alt={t.about.photoAlt} width={953} height={953} loading="lazy" />
          <div className="about-text">
            {t.about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <div className="about-lists">
          <div>
            <h3>{t.about.skillsTitle}</h3>
            <Rows items={t.about.skills} />
          </div>
          <div>
            <h3>{t.about.factsTitle}</h3>
            <Rows items={t.about.facts} />
          </div>
        </div>
      </div>
    </section>
  )
}
