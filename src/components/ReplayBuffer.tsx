import { useEffect, useState } from 'react'
import { useI18n } from '../i18n'

const KEPT = 15
const SHOWN = 24

export default function ReplayBuffer() {
  const { t } = useI18n()
  const [recording, setRecording] = useState(false)
  const [newest, setNewest] = useState(0)
  const [savedAt, setSavedAt] = useState<number | null>(null)

  useEffect(() => {
    if (!recording) return
    const timer = setInterval(() => setNewest((n) => n + 1), 450)
    return () => clearInterval(timer)
  }, [recording])

  const slots = Array.from({ length: SHOWN }, (_, i) => {
    const id = newest - SHOWN + 1 + i
    if (id < 1) return 'empty'
    if (savedAt !== null && id <= savedAt && id > savedAt - KEPT) return 'saved'
    return id > newest - KEPT ? 'kept' : 'dropped'
  })
  const message = savedAt !== null ? t.buffer.saved : newest > 0 ? t.buffer.recording : t.buffer.idle

  const toggle = () => {
    if (!recording) {
      setNewest(savedAt === null ? newest : 0)
      setSavedAt(null)
    }
    setRecording(!recording)
  }
  const save = () => {
    setSavedAt(newest)
    setRecording(false)
  }

  return (
    <div className="buffer" role="group" aria-label={t.buffer.label}>
      <h4>{t.buffer.title}</h4>
      <div className="buffer-track" aria-hidden="true">
        {slots.map((state, i) => (
          <i key={i} className={state} />
        ))}
      </div>
      <p aria-live="polite">{message}</p>
      <div className="actions">
        <button type="button" className="button" onClick={toggle}>
          {recording ? t.buffer.stop : t.buffer.record}
        </button>
        <button type="button" className="button quiet" onClick={save} disabled={!recording || newest < KEPT}>
          {t.buffer.save}
        </button>
      </div>
    </div>
  )
}
