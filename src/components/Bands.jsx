import { useEffect, useRef } from 'react'
import { bands } from '../data/site'
import { reduceMotion } from '../lib/motion'
import TechLogo from './TechLogo'

// Le contenu est répété (nombre pair de copies) pour que le défilement tourne en boucle sans trou.
const Row = ({ items, copies }) =>
  Array.from({ length: copies }, (_, c) =>
    items.map((t, i) => (
      <span key={`${c}-${i}`} className="bl" title={t}>
        <TechLogo name={t} decorative />
      </span>
    )),
  )

/**
 * Deux rangées parallèles où défilent sans fin les logos des technologies, en sens inverse.
 * Elles accélèrent avec la vitesse du défilement et changent de sens quand on remonte.
 */
export default function Bands() {
  const front = useRef(null)
  const back = useRef(null)

  useEffect(() => {
    if (reduceMotion) return
    const rows = [
      { el: front.current, k: -1, x: 0 },
      { el: back.current, k: 1, x: 0 },
    ]
    let vel = 0
    let lastY = window.scrollY
    let dir = 1
    let raf = 0
    // La largeur des bandeaux n'est mesurée qu'au départ et au redimensionnement (jamais à chaque image).
    const measure = () => rows.forEach((r) => (r.half = r.el.scrollWidth / 2))
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    const loop = () => {
      const dy = window.scrollY - lastY
      lastY = window.scrollY
      vel += (dy - vel) * 0.1
      if (Math.abs(dy) > 1) dir = dy > 0 ? 1 : -1
      const speed = 1 + Math.min(Math.abs(vel), 50) * 0.35
      rows.forEach((r) => {
        const half = r.half
        r.x += r.k * dir * speed * (r.k > 0 ? 0.8 : 1)
        if (r.x <= -half) r.x += half
        if (r.x > 0) r.x -= half
        r.el.style.transform = `translate3d(${r.x}px,0,0)`
      })
      raf = requestAnimationFrame(loop)
    }
    // L'animation s'arrête quand les bandeaux sont hors de l'écran.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !raf) {
        lastY = window.scrollY
        raf = requestAnimationFrame(loop)
      } else if (!e.isIntersecting && raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    })
    io.observe(front.current.closest('.bands'))
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <div className="bands" aria-hidden="true">
      <div className="band back">
        <div className="band-row" ref={back}>
          <Row items={bands.back} copies={6} />
        </div>
      </div>
      <div className="band front">
        <div className="band-row" ref={front}>
          <Row items={bands.front} copies={4} />
        </div>
      </div>
    </div>
  )
}
