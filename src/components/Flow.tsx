import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { useI18n } from '../i18n'

const STEP_MS = 650
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Diagrama de sequência: um webhook de pagamento e o que muda quando ele chega repetido. */
export default function Flow() {
  const { t } = useI18n()
  const [repeated, setRepeated] = useState(false)
  const [shown, setShown] = useState(() => (still() ? t.flow.first.length : 0))

  const messages = repeated ? t.flow.again : t.flow.first
  const done = shown >= messages.length

  useEffect(() => {
    if (done) return
    const timer = setTimeout(() => setShown((n) => n + 1), STEP_MS)
    return () => clearTimeout(timer)
  }, [done, shown])

  const run = (again: boolean) => {
    setRepeated(again)
    setShown(still() ? 99 : 0)
  }

  return (
    <figure className="flow">
      <figcaption>
        <strong>{t.flow.title}</strong>
        <span>{t.flow.note}</span>
      </figcaption>
      <div className="lanes">
        {t.flow.lanes.map((lane) => (
          <span key={lane}>{lane}</span>
        ))}
      </div>
      <ol className="messages">
        {messages.map((m, i) => (
          <li
            key={`${repeated}-${i}`}
            className={`${i < shown ? 'on' : ''} ${m.to < m.from ? 'back' : ''}`}
            style={{ '--start': Math.min(m.from, m.to), '--span': Math.abs(m.to - m.from) } as CSSProperties}
          >
            <span>{m.text}</span>
          </li>
        ))}
      </ol>
      <p className="result" role="status">
        {done ? (repeated ? t.flow.againResult : t.flow.firstResult) : t.flow.running}
      </p>
      <div className="flow-actions">
        <button type="button" onClick={() => run(false)} disabled={!done}>
          {t.flow.pay}
        </button>
        <button type="button" onClick={() => run(true)} disabled={!done}>
          {t.flow.repeat}
        </button>
      </div>
    </figure>
  )
}
