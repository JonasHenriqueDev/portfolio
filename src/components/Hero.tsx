import { EMAIL, GITHUB, LINKEDIN, repo } from '../data/links'
import { useI18n } from '../i18n'
import Planet from './Planet'

export default function Hero() {
  const { t } = useI18n()

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <h1>{t.hero.headline}</h1>
          <p className="hero-intro">{t.hero.intro}</p>
          <div className="actions">
            <a className="button" href={`mailto:${EMAIL}`}>
              {t.hero.email}
            </a>
            <a href="#projetos">{t.hero.projects}</a>
            <a href={GITHUB}>GitHub</a>
            <a href={LINKEDIN}>LinkedIn</a>
          </div>
        </div>
        <div className="hero-planet">
          <Planet />
          <p>
            {t.planet.note} <a href={repo('spaceblocks-spheretest')}>{t.planet.noteLink}</a>.
          </p>
        </div>
      </div>
    </section>
  )
}
