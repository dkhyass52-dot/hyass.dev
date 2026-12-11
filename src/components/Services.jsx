import { useEffect, useRef } from 'react'
import { headings, services } from '../data/site'
import { gsap, reduceMotion } from '../lib/motion'
import { SectionHead } from './ui'
import TechLogo, { hasLogo } from './TechLogo'

/** Petite coche des listes « inclus ». */
const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
)

/**
 * Services : une ligne par offre, séparées par des filets.
 * Numéro · titre et promesse · description et ce qui est inclus · technologies.
 */
export default function Services() {
  const list = useRef(null)

  // Les lignes montent l'une après l'autre ; le filet du haut se trace de gauche à droite.
  useEffect(() => {
    if (reduceMotion) return
    const ctx = gsap.context(() => {
      gsap.from('.sv', { y: 50, opacity: 0, stagger: 0.12, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: list.current, start: 'top 85%' } })
      gsap.from('.sv-line', { scaleX: 0, transformOrigin: 'left', stagger: 0.12, duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: list.current, start: 'top 85%' } })
    }, list)
    return () => ctx.revert()
  }, [])

  return (
    <section className="sec wrap pt-0" id="services">
      <SectionHead label="Services">{headings.services}</SectionHead>
      <div ref={list} className="sv-list">
        {services.map((s, i) => (
          <article key={s.title} className="sv">
            <span className="sv-line" aria-hidden="true" />
            <span className="sv-n">{String(i + 1).padStart(2, '0')}</span>
            <div className="sv-head">
              <h3>{s.title}</h3>
              <p className="sv-kicker">{s.kicker}</p>
            </div>
            <div className="sv-body">
              <p>{s.text}</p>
              <ul>
                {s.includes.map((x) => (
                  <li key={x}>
                    <Check />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="sv-tech" aria-label="Technologies">
              {s.tags.map((t) => (
                <li key={t} title={t}>
                  {hasLogo(t) && <TechLogo name={t} size={18} decorative />}
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
