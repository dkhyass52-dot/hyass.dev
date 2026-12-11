import { useEffect, useRef } from 'react'
import { about, site } from '../data/site'
import { gsap, ScrollTrigger, reduceMotion } from '../lib/motion'
import { Arrow, LinkButton } from './ui'
import portrait from '../assets/images/portrait.jpg'

/**
 * À propos : une grande phrase qui s'allume au fil de la lecture,
 * puis le portrait, la présentation, les chiffres, le parcours et la façon de travailler.
 */
export default function About() {
  const root = useRef(null)

  useEffect(() => {
    if (reduceMotion) return
    const el = root.current
    const ctx = gsap.context(() => {
      // Les mots de la grande phrase s'allument au fil du défilement.
      const words = [...el.querySelectorAll('.ab-statement .w')]
      ScrollTrigger.create({
        trigger: el.querySelector('.ab-statement'),
        start: 'top 80%',
        end: 'bottom 45%',
        scrub: true,
        onUpdate: (s) => {
          const n = Math.round(s.progress * words.length)
          words.forEach((w, i) => w.classList.toggle('lit', i < n))
        },
      })

      // Le portrait se découvre doucement.
      gsap.fromTo(
        '.ab-photo img',
        { scale: 1.12, clipPath: 'inset(12% 0 0 0 round 22px)' },
        { scale: 1, clipPath: 'inset(0% 0 0 0 round 22px)', duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.ab-photo', start: 'top 85%' } },
      )

      // Les chiffres comptent depuis zéro.
      el.querySelectorAll('.ab-stats .count').forEach((c) =>
        gsap.from(c, { textContent: 0, duration: 1.4, ease: 'power2.out', snap: { textContent: 1 }, scrollTrigger: { trigger: c, start: 'top 90%' } }),
      )

      // Les lignes du parcours et les points forts arrivent l'un après l'autre.
      gsap.from('.ab-path li, .ab-values li', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.ab-path', start: 'top 85%' },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section className="sec wrap" id="apropos" ref={root}>
      {/* La grande phrase */}
      <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]">
        <p className="label sm:pt-[.7rem]">À propos</p>
        <p className="ab-statement">
          {about.statement
            .split(/(\s+)/)
            .filter(Boolean)
            .map((w, i) => (/^\s+$/.test(w) ? w : <span key={i} className="w">{w}</span>))}
        </p>
      </div>

      <div className="ab-grid">
        {/* Portrait */}
        <figure className="ab-photo">
          <div className="ab-frame">
            <img src={portrait} alt={about.photoAlt} loading="lazy" decoding="async" />
          </div>
          <figcaption>
            <b>{site.name}</b>
            <span>
              {site.role} · {site.location}
            </span>
            <span className="ab-status">
              <i aria-hidden="true" />
              {about.status}
            </span>
          </figcaption>
        </figure>

        <div className="ab-content">
          {/* Présentation */}
          <div className="ab-bio">
            {about.bio.map((p) => (
              <p key={p.slice(0, 20)} className="fade">
                {p}
              </p>
            ))}
          </div>

          {/* Chiffres */}
          <dl className="ab-stats fade">
            {about.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>
                  {s.value > 1 ? <span className="count">{s.value}</span> : s.value}
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>

          {/* Parcours */}
          <div>
            <p className="label ab-sub">Parcours</p>
            <ol className="ab-path">
              {about.path.map((p) => (
                <li key={p.what}>
                  <span className="when">{p.when}</span>
                  <div>
                    <b>{p.what}</b>
                    <span>{p.where}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Façon de travailler */}
          <div>
            <p className="label ab-sub">Ma façon de travailler</p>
            <ol className="ab-values">
              {about.values.map((v, i) => (
                <li key={v.title}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <b>{v.title}</b>
                  <p>{v.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="ab-ctas">
            <LinkButton href={site.links.cv} newTab className="btn btn-ink" missing="CV à ajouter dans src/data/site.js (links.cv)">
              Télécharger mon CV <Arrow />
            </LinkButton>
            <a href="#contact" className="btn btn-line">
              Me contacter
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
