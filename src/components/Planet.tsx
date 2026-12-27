import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../i18n'
import { createPlanet } from '../planet/renderer'

const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Planet() {
  const { t } = useI18n()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sliderRef = useRef<HTMLInputElement>(null)
  const redrawRef = useRef<() => void>(() => {})
  const introRef = useRef(true)
  const [spinning, setSpinning] = useState(() => !prefersStill())
  const spinningRef = useRef(spinning)
  const [supported, setSupported] = useState(true)

  useEffect(() => {
    spinningRef.current = spinning
    redrawRef.current()
  }, [spinning])

  useEffect(() => {
    const canvas = canvasRef.current
    const slider = sliderRef.current
    if (!canvas || !slider) return
    const planet = createPlanet(canvas)
    if (!planet) {
      queueMicrotask(() => setSupported(false))
      return
    }

    let x = 31
    let z = 33
    let frame = 0
    let visible = true
    let last = 0
    let slowFrames = 0
    let introTime = prefersStill() ? 1 : 0
    let drag: { id: number; x: number; y: number } | null = null
    if (introTime === 0) slider.value = '0'

    const tick = (now: number) => {
      frame = 0
      const elapsed = last ? (now - last) / 1000 : 0
      const dt = Math.min(elapsed, 0.05)
      last = now
      const inIntro = introRef.current && introTime < 1
      if (inIntro) {
        introTime = Math.min(1, introTime + elapsed / 2.4)
        const t = Math.max(0, (introTime - 0.2) / 0.8)
        slider.value = String(100 * (t * t * (3 - 2 * t)))
      }
      if (spinningRef.current && !drag) x += dt * 1.1
      // Sem aceleração de vídeo, girar o tempo todo travaria a página: para depois da abertura.
      slowFrames = elapsed > 0.08 ? slowFrames + 1 : 0
      if (slowFrames > 12 && !inIntro && spinningRef.current) {
        spinningRef.current = false
        setSpinning(false)
      }
      planet.draw({ x, z, roundness: Number(slider.value) / 100 })
      if (visible && (spinningRef.current || inIntro)) request()
      else last = 0
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    redrawRef.current = request

    const down = (e: PointerEvent) => {
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY }
      canvas.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (drag?.id !== e.pointerId) return
      const unit = 36 / Math.min(canvas.clientWidth, canvas.clientHeight)
      x -= (e.clientX - drag.x) * unit
      z -= (e.clientY - drag.y) * unit
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY }
      request()
    }
    const up = () => {
      drag = null
      request()
    }
    const lost = (e: Event) => {
      e.preventDefault()
      setSupported(false)
    }
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)
    canvas.addEventListener('webglcontextlost', lost)

    const resize = new ResizeObserver(request)
    resize.observe(canvas)
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) request()
    })
    seen.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      seen.disconnect()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
      canvas.removeEventListener('webglcontextlost', lost)
      redrawRef.current = () => {}
    }
  }, [])

  if (!supported) {
    return (
      <div className="planet">
        <img src={`${import.meta.env.BASE_URL}planet.webp`} alt={t.planet.alt} width={1000} height={1000} />
      </div>
    )
  }

  return (
    <div className="planet">
      <canvas ref={canvasRef} role="img" aria-label={t.planet.alt} />
      <div className="planet-controls">
        <label>
          <span>{t.planet.flat}</span>
          <input
            ref={sliderRef}
            type="range"
            min={0}
            max={100}
            step="any"
            defaultValue={100}
            aria-label={t.planet.slider}
            onInput={() => {
              introRef.current = false
              redrawRef.current()
            }}
          />
          <span>{t.planet.round}</span>
        </label>
        <button type="button" onClick={() => setSpinning((s) => !s)}>
          {spinning ? t.planet.pause : t.planet.play}
        </button>
      </div>
    </div>
  )
}
