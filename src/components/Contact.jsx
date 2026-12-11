import { Fragment, useEffect, useRef, useState } from 'react'
import { headings, projectTypes, site } from '../data/site'
import { gsap, reduceMotion } from '../lib/motion'
import { Arrow, CopyButton, LinkButton } from './ui'
import TechLogo from './TechLogo'
import avatar from '../assets/images/avatar.jpg'

/**
 * Contact : coordonnées à gauche, formulaire à droite.
 * Le formulaire envoie les messages par Web3Forms (clé dans src/data/site.js → web3formsKey).
 */
export default function Contact() {
  const title = useRef(null)
  const mail = useRef(null)
  const tel = useRef(null)

  // Le grand titre grossit légèrement en arrivant.
  useEffect(() => {
    if (reduceMotion) return
    const ctx = gsap.context(() => {
      gsap.from(title.current, { scale: 0.92, transformOrigin: 'left bottom', ease: 'none', scrollTrigger: { trigger: title.current, start: 'top bottom', end: 'top 50%', scrub: true } })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section className="sec wrap contact pt-0" id="contact">
      <p className="label mb-[1.4rem]">Contact</p>
      <h2 ref={title}>
        <span className="rv block">{headings.contact[0]}</span>
        <span className="rv block ct-soft">{headings.contact[1]}</span>
      </h2>

      <div className="ct-grid">
        {/* Coordonnées */}
        <div className="ct-info">
          <div className="ct-person fade">
            <img src={avatar} alt="" width="56" height="56" />
            <p>
              <b>{site.name}</b>
              {site.responseTime}
            </p>
          </div>

          <a href={site.links.whatsapp} className="ct-wa fade" target="_blank" rel="noopener noreferrer">
            <TechLogo name="Statut WhatsApp" size={22} decorative />
            <span>
              <b>Écrire sur WhatsApp</b>
              <small>Le plus rapide pour démarrer</small>
            </span>
            <Arrow />
          </a>

          <div className="ct-rows">
            <div className="ct-row">
              <small>E-mail</small>
              <strong ref={mail}>{site.email}</strong>
              <CopyButton text={site.email} targetRef={mail} />
            </div>
            <div className="ct-row">
              <small>Téléphone et WhatsApp</small>
              <strong ref={tel}>{site.phone}</strong>
              <CopyButton text={site.phone} targetRef={tel} />
            </div>
            <div className="ct-row">
              <small>Localisation</small>
              <strong>{site.location}</strong>
              <span className="ct-tag">Sur place ou à distance</span>
            </div>
          </div>

          <div className="ct-links">
            <LinkButton href={site.links.github} className="btn btn-line btn-sm" missing="Lien GitHub à ajouter dans src/data/site.js">
              <TechLogo name="GitHub" size={16} decorative /> GitHub
            </LinkButton>
            <LinkButton href={site.links.linkedin} className="btn btn-line btn-sm" missing="Lien LinkedIn à ajouter dans src/data/site.js">
              LinkedIn
            </LinkButton>
            <LinkButton href={site.links.cv} newTab className="btn btn-line btn-sm" missing="CV à ajouter dans src/data/site.js">
              Mon CV
            </LinkButton>
          </div>
        </div>

        {/* Formulaire */}
        <div className="fade">
          <MessageForm />
        </div>
      </div>
    </section>
  )
}

function MessageForm() {
  const [status, setStatus] = useState('idle') // idle · sending · sent · error
  const [error, setError] = useState('')
  const [sentTo, setSentTo] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    const name = String(f.get('name') || '').trim()
    const email = String(f.get('email') || '').trim()
    const phone = String(f.get('phone') || '').trim()
    const message = String(f.get('message') || '').trim()
    const type = String(f.get('type') || '')

    if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
      setStatus('error')
      setError('Indiquez votre nom, un e-mail valide et quelques mots sur votre projet.')
      return
    }
    // Champ piège invisible : rempli seulement par les robots.
    if (f.get('botcheck')) return

    // Sans clé Web3Forms : l'application e-mail du visiteur s'ouvre avec le message déjà rempli.
    if (!site.web3formsKey) {
      const subject = encodeURIComponent(`Projet : ${type} · ${name}`)
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}${phone ? `\n${phone}` : ''}`)
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    setError('')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `Nouveau projet (${type}) · ${name}`,
          from_name: 'Portfolio hyass-dev',
          replyto: email,
          'Type de projet': type,
          Nom: name,
          'E-mail': email,
          'Téléphone / WhatsApp': phone || '—',
          Message: message,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success === false) throw new Error(data.message || 'Envoi refusé')
      form.reset()
      setSentTo(name.split(' ')[0])
      setStatus('sent')
    } catch {
      setStatus('error')
      setError(`L’envoi n’a pas abouti. Réessayez, ou écrivez-moi directement sur WhatsApp ou à ${site.email}.`)
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-card form-done" role="status">
        <span className="done-ico" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3>Merci {sentTo}, votre message est bien arrivé.</h3>
        <p>Je vous réponds sous 24&nbsp;h, par e-mail ou sur WhatsApp. Pour aller plus vite, vous pouvez aussi m’écrire directement.</p>
        <div className="flex flex-wrap gap-[.6rem]">
          <a href={site.links.whatsapp} className="btn btn-ink btn-sm" target="_blank" rel="noopener noreferrer">
            Écrire sur WhatsApp
          </a>
          <button type="button" className="btn btn-line btn-sm" onClick={() => setStatus('idle')}>
            Envoyer un autre message
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="form-card" onSubmit={submit} noValidate>
      <div className="form-head">
        <b>Parlez-moi de votre projet</b>
        <span>Les champs marqués * sont obligatoires.</span>
      </div>

      <fieldset className="fld">
        <legend>Type de projet</legend>
        <div className="choices">
          {projectTypes.map((t, i) => (
            <Fragment key={t.value}>
              <input type="radio" name="type" id={`type-${i}`} value={t.value} defaultChecked={i === 0} />
              <label htmlFor={`type-${i}`}>{t.label}</label>
            </Fragment>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="fld">
          <label htmlFor="f-name">Nom complet *</label>
          <input id="f-name" name="name" type="text" placeholder="Votre nom" autoComplete="name" required />
        </div>
        <div className="fld">
          <label htmlFor="f-email">E-mail *</label>
          <input id="f-email" name="email" type="email" placeholder="vous@exemple.com" autoComplete="email" required />
        </div>
      </div>
      <div className="fld">
        <label htmlFor="f-phone">Téléphone ou WhatsApp</label>
        <input id="f-phone" name="phone" type="tel" placeholder="+229 …" autoComplete="tel" />
      </div>
      <div className="fld">
        <label htmlFor="f-msg">Votre message *</label>
        <textarea id="f-msg" name="message" placeholder="Votre activité, ce que vous voulez obtenir, vos délais…" required />
      </div>
      {/* piège à robots, invisible pour les visiteurs */}
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="form-foot">
        <p className={`form-note ${status === 'error' ? 'err' : ''}`} role="status">
          {status === 'error' ? error : 'Réponse sous 24 heures, sans engagement.'}
        </p>
        <button className="btn btn-ink" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'} <Arrow />
        </button>
      </div>
    </form>
  )
}
