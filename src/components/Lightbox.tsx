import { useEffect } from 'react'
import { strings, type Lang } from '../i18n/strings'
import { ChevronIcon, CloseIcon } from './icons'

export interface LightboxImage {
  src: string
  alt: string
  caption?: string
}

interface Props {
  images: LightboxImage[]
  index: number | null
  lang: Lang
  onClose: () => void
  onChange: (index: number) => void
}

export function Lightbox({ images, index, lang, onClose, onChange }: Props) {
  const step = (delta: number) => {
    if (index === null) return
    onChange((index + delta + images.length) % images.length)
  }

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') step(lang === 'fa' ? 1 : -1)
      if (e.key === 'ArrowRight') step(lang === 'fa' ? -1 : 1)
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [index, lang, onClose, onChange])

  if (index === null || !images[index]) return null
  const current = images[index]

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.caption ?? current.alt}
      onClick={onClose}
    >
      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="icon-btn lightbox-close"
          onClick={onClose}
          aria-label={strings.lightboxClose[lang]}
          autoFocus
        >
          <CloseIcon />
        </button>
        <img src={current.src} alt={current.alt} />
        {(current.caption || images.length > 1) && (
          <p className="lightbox-caption">
            {current.caption ? `${current.caption} · ` : ''}
            {index + 1} / {images.length}
          </p>
        )}
        {images.length > 1 && (
          <>
            <button
              type="button"
              className="lightbox-btn lightbox-btn--prev"
              onClick={() => step(-1)}
              aria-label={strings.lightboxPrev[lang]}
            >
              <ChevronIcon
                style={{ transform: lang === 'fa' ? 'none' : 'rotate(180deg)' }}
              />
            </button>
            <button
              type="button"
              className="lightbox-btn lightbox-btn--next"
              onClick={() => step(1)}
              aria-label={strings.lightboxNext[lang]}
            >
              <ChevronIcon
                style={{ transform: lang === 'fa' ? 'rotate(180deg)' : 'none' }}
              />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
