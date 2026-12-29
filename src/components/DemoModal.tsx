import { useEffect, useRef } from 'react'
import { themes, type ThemeId } from '../config/themes'
import { strings, type Lang } from '../i18n/strings'
import { CheckIcon, CloseIcon, FlowerMark } from './icons'

interface Props {
  open: boolean
  theme: ThemeId
  lang: Lang
  demoMode: boolean
  onClose: () => void
  onThemeChange: (theme: ThemeId) => void
  onLangChange: (lang: Lang) => void
  onDemoModeChange: (enabled: boolean) => void
  onReset: () => void
}

export function DemoModal({
  open,
  theme,
  lang,
  demoMode,
  onClose,
  onThemeChange,
  onLangChange,
  onDemoModeChange,
  onReset,
}: Props) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return
    lastFocused.current = document.activeElement as HTMLElement | null
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      lastFocused.current?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="demo-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-title"
        aria-describedby="demo-subtitle"
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="demo-head">
          <div>
            <h2 id="demo-title">{strings.demoTitle[lang]}</h2>
            <p id="demo-subtitle">{strings.demoSubtitle[lang]}</p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            ref={closeRef}
            aria-label={strings.demoClose[lang]}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="demo-group">
          <span className="demo-group-label">
            {strings.demoThemeLabel[lang]}
          </span>
          <div className="theme-options" role="group">
            {themes.map((item) => (
              <button
                type="button"
                className="theme-option"
                key={item.id}
                aria-pressed={theme === item.id}
                onClick={() => onThemeChange(item.id)}
              >
                <span className="theme-swatches" aria-hidden="true">
                  {item.swatches.map((color) => (
                    <span key={color} style={{ background: color }} />
                  ))}
                </span>
                <span className="theme-option-text">
                  <strong>{item.name[lang]}</strong>
                  <small>{item.description[lang]}</small>
                </span>
                {theme === item.id && (
                  <CheckIcon className="theme-check" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="demo-group">
          <span className="demo-group-label">
            {strings.demoLangLabel[lang]}
          </span>
          <div className="demo-langs" role="group">
            <button
              type="button"
              className="demo-lang-btn"
              aria-pressed={lang === 'fa'}
              onClick={() => onLangChange('fa')}
            >
              {strings.langFa[lang]}
            </button>
            <button
              type="button"
              className="demo-lang-btn"
              aria-pressed={lang === 'en'}
              onClick={() => onLangChange('en')}
            >
              {strings.langEn[lang]}
            </button>
          </div>
        </div>

        <div className="demo-preview" aria-live="polite">
          <div>
            <div className="demo-preview-label">
              {strings.demoPreviewLabel[lang]}
            </div>
            <div className="demo-preview-quote">
              {strings.demoPreviewText[lang]}
            </div>
          </div>
          <span className="demo-preview-dot" aria-hidden="true">
            <FlowerMark />
          </span>
        </div>

        <div className="demo-toggle-row">
          <div>
            <strong>{strings.demoModeToggle[lang]}</strong>
            <small>{strings.demoModeHint[lang]}</small>
          </div>
          <button
            type="button"
            className="switch"
            role="switch"
            aria-checked={demoMode}
            aria-label={strings.demoModeToggle[lang]}
            onClick={() => onDemoModeChange(!demoMode)}
          />
        </div>

        <div className="demo-footer">
          <button type="button" className="text-btn" onClick={onReset}>
            {strings.demoReset[lang]}
          </button>
          <button type="button" className="btn btn--primary btn--sm" onClick={onClose}>
            {strings.demoClose[lang]}
          </button>
        </div>
      </div>
    </div>
  )
}
