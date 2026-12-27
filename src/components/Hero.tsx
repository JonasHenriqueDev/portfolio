import photo from '../assets/profile.jpg'
import { GITHUB, LINKEDIN } from '../data/links'
import { useI18n } from '../i18n'

export default function Hero() {
  const { t } = useI18n()

  return (
    <section className="hero">
      <img src={photo} alt={t.about.photoAlt} width={953} height={953} fetchPriority="high" />
      <div className="hero-text">
        <h1>
          Jonas <br />
          Santos
        </h1>
        <p>{t.hero.intro}</p>
        <div className="actions">
          <a className="button" href="#contato">
            {t.hero.email}
          </a>
          <a href={GITHUB}>GitHub</a>
          <a href={LINKEDIN}>LinkedIn</a>
        </div>
      </div>
    </section>
  )
}
