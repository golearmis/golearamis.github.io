import { photos } from '../content/photos'
import { site } from '../content/site'
import { getSettings } from '../services/contentRepository'
import { strings, type Lang } from '../i18n/strings'
import {
  ArrowDownIcon,
  InstagramIcon,
  MapPinIcon,
  WhatsAppIcon,
} from './icons'

interface Props {
  lang: Lang
}

export function Hero({ lang }: Props) {
  const whatsapp = getSettings().whatsappNumber.replace(/\D/g, '')

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <img
        className="hero-photo"
        src={photos.hero.src}
        alt={photos.hero.alt[lang]}
        fetchPriority="high"
      />
      <div className="container hero-content">
        <span className="hero-chip">{site.branch[lang]}</span>
        <span className="eyebrow">{strings.heroEyebrow[lang]}</span>
        <h1 className="hero-title" id="hero-title">
          {site.name[lang]}
        </h1>
        <p className="hero-tagline">{site.tagline[lang]}</p>
        <div className="hero-promises">
          {site.promises.map((promise) => (
            <span className="hero-promise" key={promise.fa}>
              {promise[lang]}
            </span>
          ))}
        </div>
        <div className="hero-actions">
          {whatsapp ? (
            <a
              className="btn btn--primary"
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>{strings.heroWhatsApp[lang]}</span>
            </a>
          ) : (
            <a
              className="btn btn--primary"
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon />
              <span>{strings.heroInstagram[lang]}</span>
            </a>
          )}
          <a
            className="btn btn--outline"
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
            <span>{strings.heroInstagram[lang]}</span>
          </a>
          <a
            className="btn btn--outline"
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPinIcon />
            <span>{strings.heroDirections[lang]}</span>
          </a>
        </div>
        <a className="hero-scroll" href="#about">
          <span>{strings.heroScroll[lang]}</span>
          <ArrowDownIcon />
        </a>
      </div>
    </section>
  )
}
