import { GITHUB, LINKEDIN } from '../data/links'
import { useI18n } from '../i18n'
import Flow from './Flow'

export default function Hero() {
  const { t, locale } = useI18n()

  return (
    <section className="hero wrap">
      <div>
        <h1>{t.hero.headline}</h1>
        <p className="intro">{t.hero.intro}</p>
        <div className="actions">
          <a className="button" href="#contato">
            {t.hero.email}
          </a>
          <a href={GITHUB}>GitHub</a>
          <a href={LINKEDIN}>LinkedIn</a>
        </div>
      </div>
      <Flow key={locale} />
    </section>
  )
}
