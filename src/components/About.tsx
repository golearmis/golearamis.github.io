import type { CSSProperties } from 'react'
import { photos } from '../content/photos'
import { site, type offering } from '../content/site'
import { strings, type Lang } from '../i18n/strings'
import { ArrowIcon, BouquetIcon, BoxIcon, CeremonyIcon, PlantIcon } from './icons'

const iconMap: Record<offering['icon'], typeof BouquetIcon> = {
  bouquet: BouquetIcon,
  box: BoxIcon,
  ceremony: CeremonyIcon,
  plant: PlantIcon,
}

interface Props {
  lang: Lang
}

export function About({ lang }: Props) {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-media" data-reveal>
          <div className="about-media-frame">
            <img
              src={photos.about.src}
              alt={photos.about.alt[lang]}
              loading="lazy"
              width="1080"
              height="1920"
            />
          </div>
          <span className="about-media-tag">{site.slogan[lang]}</span>
        </div>

        <div className="about-copy" data-reveal style={{ '--reveal-delay': '120ms' } as CSSProperties}>
          <span className="eyebrow">{strings.aboutEyebrow[lang]}</span>
          <h2 className="section-title" id="about-title">
            {strings.aboutTitle[lang]}
          </h2>
          <p className="section-lead">{site.description[lang]}</p>

          <h3 className="offerings-heading">
            {strings.offeringsTitle[lang]}
          </h3>
          <div className="offerings">
            {site.offerings.map((item, index) => {
              const Icon = iconMap[item.icon]
              return (
                <article
                  className="offering-card"
                  key={item.id}
                  data-reveal
                  style={{ '--reveal-delay': `${index * 70}ms` } as CSSProperties}
                >
                  <span className="offering-icon">
                    <Icon />
                  </span>
                  <h3>{item.title[lang]}</h3>
                  <p>{item.description[lang]}</p>
                </article>
              )
            })}
          </div>

          <a
            className="about-note"
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ArrowIcon />
            <span>{strings.aboutNote[lang]}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
