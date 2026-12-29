import { useState } from 'react'
import { photos } from '../content/photos'
import { strings, type Lang } from '../i18n/strings'
import { Lightbox } from './Lightbox'

interface Props {
  lang: Lang
}

export function Gallery({ lang }: Props) {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section
      className="section section--alt"
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <div className="container">
        <div className="gallery-head">
          <div>
            <span className="eyebrow">{strings.galleryEyebrow[lang]}</span>
            <h2 className="section-title" id="gallery-title">
              {strings.galleryTitle[lang]}
            </h2>
          </div>
          <p className="section-lead">{strings.gallerySubtitle[lang]}</p>
        </div>

        <div className="gallery-grid">
          {photos.gallery.map((photo, index) => (
            <button
              type="button"
              className="gallery-item"
              key={photo.src}
              data-aspect={photo.aspect}
              onClick={() => setActive(index)}
              aria-label={`${strings.galleryOpen[lang]}: ${photo.caption[lang]}`}
            >
              <img
                src={photo.src}
                alt={photo.alt[lang]}
                loading="lazy"
                decoding="async"
              />
              <span className="gallery-caption">{photo.caption[lang]}</span>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        images={photos.gallery.map((p) => ({
          src: p.src,
          alt: p.alt[lang],
          caption: p.caption[lang],
        }))}
        index={active}
        lang={lang}
        onClose={() => setActive(null)}
        onChange={setActive}
      />
    </section>
  )
}
