import { useI18n } from '../i18n'

export default function Navbar() {
  const { t, toggleLocale } = useI18n()

  return (
    <header className="nav wrap">
      <a href="#conteudo" className="nav-name">
        Jonas Santos
      </a>
      <nav>
        <a href="#projetos">{t.nav.projects}</a>
        <a href="#experiencia">{t.nav.work}</a>
        <a href="#sobre">{t.nav.about}</a>
        <a href="#contato">{t.nav.contact}</a>
      </nav>
      <button type="button" onClick={toggleLocale} aria-label={t.nav.toggleLabel}>
        {t.nav.toggle}
      </button>
    </header>
  )
}
