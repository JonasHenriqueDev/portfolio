import { useState } from 'react'
import { EMAIL, GITHUB, LINKEDIN } from '../data/links'
import { useI18n } from '../i18n'

export default function Contact() {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <footer id="contato" className="contact">
      <div className="wrap">
        <h2>{t.contact.title}</h2>
        <p>{t.contact.text}</p>
        <a className="contact-email" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <div className="actions">
          <button type="button" className="button" onClick={copy} aria-live="polite">
            {copied ? t.contact.copied : t.contact.copy}
          </button>
          <a href={LINKEDIN}>LinkedIn</a>
          <a href={GITHUB}>GitHub</a>
        </div>
        <p className="sign">Jonas Santos, Garanhuns, PE. {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
