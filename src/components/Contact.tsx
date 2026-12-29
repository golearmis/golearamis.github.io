import { useState, type CSSProperties } from 'react'
import { site } from '../content/site'
import { strings, type Lang } from '../i18n/strings'
import {
  ArrowIcon,
  CheckIcon,
  CopyIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './icons'
import {
  getLocalPhone,
  getWhatsAppDirectUrl,
  getWhatsAppNumber,
} from '../services/contentRepository'

interface Props {
  lang: Lang
}

export function Contact({ lang }: Props) {
  const [copied, setCopied] = useState(false)
  const localPhone = getLocalPhone()
  const whatsappNumber = getWhatsAppNumber()
  const whatsappDirect = getWhatsAppDirectUrl()

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText(site.instagram.handle)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable — the handle is visible as selectable text.
    }
  }

  return (
    <section
      className="section section--alt"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <span className="eyebrow">{strings.contactEyebrow[lang]}</span>
        <h2 className="section-title" id="contact-title">
          {strings.contactTitle[lang]}
        </h2>

        <div className="contact-banner" data-reveal>
          <p className="contact-banner-title">{site.slogan[lang]}</p>
          <div className="contact-promises">
            {site.promises.map((promise) => (
              <span className="contact-promise" key={promise.fa}>
                {promise[lang]}
              </span>
            ))}
          </div>
        </div>

        <div className="contact-grid">
          <div
            className="contact-card contact-card--featured surface-wood"
            data-reveal
          >
            <span className="contact-label">
              <WhatsAppIcon />
              {strings.whatsappLabel[lang]}
            </span>
            <p className="contact-handle" dir="ltr">
              {localPhone}
              <span className="contact-person" dir="auto">
                ({site.contactPerson[lang]})
              </span>
            </p>
            <p className="contact-hint">{site.contactNote[lang]}</p>
            <div className="contact-actions">
              {whatsappDirect && (
                <a
                  className="btn btn--ghost"
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  <span>{strings.whatsappDirect[lang]}</span>
                </a>
              )}
            </div>
          </div>

          <div
            className="contact-card"
            data-reveal
            style={{ '--reveal-delay': '80ms' } as CSSProperties}
          >
            <span className="contact-label">
              <InstagramIcon />
              {strings.instagramLabel[lang]}
            </span>
            <p className="contact-handle" dir="ltr">
              {site.instagram.handle}
            </p>
            <p className="contact-hint">{site.contactNote[lang]}</p>
            <div className="contact-actions">
              <a
                className="btn btn--ghost"
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon />
                <span>{strings.instagramAction[lang]}</span>
              </a>
              <button type="button" className="btn btn--ghost" onClick={copyHandle}>
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>
                  {copied ? strings.copied[lang] : strings.copyHandle[lang]}
                </span>
              </button>
            </div>
          </div>

          <div
            className="contact-card"
            data-reveal
            style={{ '--reveal-delay': '160ms' } as CSSProperties}
          >
            <span className="contact-label">
              <PhoneIcon />
              {strings.phoneLabel[lang]}
            </span>
            <p className="contact-handle contact-handle--sm">
              {site.address[lang]}
            </p>
            {whatsappNumber && (
              <a
                className="contact-hint"
                href={`tel:+${whatsappNumber}`}
                dir="ltr"
              >
                📞 {localPhone} ({site.contactPerson[lang]})
              </a>
            )}
            <div className="contact-actions">
              <a
                className="btn btn--primary"
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPinIcon />
                <span>{strings.openInMaps[lang]}</span>
              </a>
              <a className="btn btn--ghost" href="#gallery">
                <ArrowIcon />
                <span>{strings.galleryTitle[lang]}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
