import type { CSSProperties } from 'react'
import { site } from '../content/site'
import { strings, type Lang } from '../i18n/strings'
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from './icons'
import {
  getLocalPhone,
  getWhatsAppDirectUrl,
  getWhatsAppNumber,
} from '../services/contentRepository'

interface Props {
  lang: Lang
}

export function Location({ lang }: Props) {
  const whatsappNumber = getWhatsAppNumber()
  const whatsappDirect = getWhatsAppDirectUrl()

  return (
    <section className="section" id="location" aria-labelledby="location-title">
      <div className="container">
        <span className="eyebrow">{strings.locationEyebrow[lang]}</span>
        <h2 className="section-title" id="location-title">
          {strings.locationTitle[lang]}
        </h2>

        <div className="location-grid" style={{ marginBlockStart: 32 }}>
          <div className="map-frame" data-reveal>
            <iframe
              title={`${site.name[lang]} — ${strings.locationTitle[lang]}`}
              src={site.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div
            className="info-card surface-wood"
            data-reveal
            style={{ '--reveal-delay': '100ms' } as CSSProperties}
          >
            <div className="info-row">
              <span className="info-label">
                <MapPinIcon />
                {strings.addressLabel[lang]}
              </span>
              <p className="info-value">{site.address[lang]}</p>
              <p className="info-hint">{site.addressNote[lang]}</p>
            </div>

            {whatsappNumber && (
              <div className="info-row">
                <span className="info-label">
                  <PhoneIcon />
                  {strings.phoneLabel[lang]}
                </span>
                <a className="info-value" href={`tel:+${whatsappNumber}`} dir="ltr">
                  📞 {getLocalPhone()} ({site.contactPerson[lang]})
                </a>
                <p className="info-hint">{site.contactNote[lang]}</p>
              </div>
            )}

            <div className="info-row">
              <span className="info-label">
                <ClockIcon />
                {strings.hoursLabel[lang]}
              </span>
              <p className="info-hint">
                {site.hours ? site.hours[lang] : strings.hoursFallback[lang]}
              </p>
            </div>

            <div className="info-actions">
              {whatsappDirect && (
                <a
                  className="btn btn--primary"
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  <span>{strings.whatsappDirect[lang]}</span>
                </a>
              )}
              <a
                className="btn btn--ghost"
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPinIcon />
                <span>{strings.openInMaps[lang]}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
