import { useState } from 'react'
import { ArrowIcon, CheckIcon } from '../components/icons'
import { useOrder } from '../context/OrderContext'
import { navigate } from '../hooks/useHashRoute'
import { strings, type Lang } from '../i18n/strings'
import { getWizard } from '../services/contentRepository'
import { emptyCustomSelection } from '../types/order'

const STEP_KEY = 'aramis-builder-step'
const STEPS = ['stepFlowers', 'stepWrapping', 'stepDecorations', 'stepReview'] as const

interface Props {
  lang: Lang
}

export function BuilderPage({ lang }: Props) {
  const { draft, setCustom } = useOrder()
  const wizard = getWizard()
  const custom = draft.custom ?? emptyCustomSelection()
  const [step, setStep] = useState(() => {
    try {
      const saved = Number(sessionStorage.getItem(STEP_KEY))
      return Number.isInteger(saved) && saved >= 0 && saved < STEPS.length ? saved : 0
    } catch {
      return 0
    }
  })

  const goTo = (next: number) => {
    setStep(next)
    try {
      sessionStorage.setItem(STEP_KEY, String(next))
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const flowerQty = (id: string) => Math.max(0, Math.floor(custom.flowers[id] ?? 0))
  const setFlowerQty = (id: string, qty: number) =>
    setCustom((prev) => {
      const flowers = { ...prev.flowers }
      if (qty <= 0) delete flowers[id]
      else flowers[id] = qty
      return { ...prev, flowers, decorationsNote: prev.decorationsNote ?? '' }
    })

  const selectedFlowers = wizard.flowers
    .map((f) => ({ flower: f, qty: flowerQty(f.id) }))
    .filter((x) => x.qty > 0)
  const totalFlowers = selectedFlowers.reduce((sum, x) => sum + x.qty, 0)
  const wrapping = wizard.wrappings.find((w) => w.id === custom.wrappingId)
  const decorations = wizard.decorations.filter((d) =>
    custom.decorationIds.includes(d.id),
  )

  return (
    <div className="page section">
      <div className="container">
        <span className="eyebrow">{strings.builderEyebrow[lang]}</span>
        <h1 className="section-title">{strings.builderTitle[lang]}</h1>
        <p className="section-lead">{strings.builderSubtitle[lang]}</p>

        <ol className="wizard-progress" aria-label={strings.builderTitle[lang]}>
          {STEPS.map((key, i) => (
            <li key={key}>
              <button
                type="button"
                className="wizard-progress-step"
                aria-current={i === step ? 'step' : undefined}
                data-done={i < step ? 'true' : 'false'}
                onClick={() => goTo(i)}
              >
                <span className="wizard-progress-num">{i + 1}</span>
                <span>{strings[key][lang]}</span>
              </button>
            </li>
          ))}
        </ol>

        <p className="wizard-step-meta">
          {strings.stepCounter[lang]} {step + 1} {strings.of[lang]} {STEPS.length} —{' '}
          <strong>{strings[STEPS[step]][lang]}</strong>
        </p>

        {/* Step 1: flowers */}
        {step === 0 && (
          <section aria-label={strings.stepFlowers[lang]}>
            <p className="section-lead">{strings.chooseFlowersHelp[lang]}</p>
            <div className="wizard-grid">
              {wizard.flowers.map((f) => {
                const qty = flowerQty(f.id)
                return (
                  <article
                    className="wizard-card"
                    key={f.id}
                    data-selected={qty > 0 ? 'true' : 'false'}
                  >
                    <div className="wizard-card-media">
                      <img src={f.image} alt={f.name[lang]} loading="lazy" />
                    </div>
                    <div className="wizard-card-body">
                      <h3>{f.name[lang]}</h3>
                      {f.sample && (
                        <span className="sample-inline">
                          {strings.sampleBadge[lang]}
                        </span>
                      )}
                      <div className="qty-controls">
                        <button
                          type="button"
                          onClick={() => setFlowerQty(f.id, qty - 1)}
                          disabled={qty === 0}
                          aria-label={`${strings.remove[lang]}: ${f.name[lang]}`}
                        >
                          −
                        </button>
                        <span
                          className="qty-value"
                          key={qty}
                          aria-live="polite"
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setFlowerQty(f.id, qty + 1)}
                          aria-label={`${strings.add[lang]}: ${f.name[lang]}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
            {totalFlowers === 0 && (
              <p className="empty-hint">{strings.emptyFlowers[lang]}</p>
            )}
          </section>
        )}

        {/* Step 2: wrapping */}
        {step === 1 && (
          <section aria-label={strings.stepWrapping[lang]}>
            <p className="section-lead">{strings.chooseWrappingHelp[lang]}</p>
            <div className="wizard-grid wizard-grid--wide">
              {wizard.wrappings.map((w) => {
                const selected = custom.wrappingId === w.id
                return (
                  <button
                    type="button"
                    className="wizard-card wizard-option"
                    key={w.id}
                    data-selected={selected ? 'true' : 'false'}
                    aria-pressed={selected}
                    onClick={() =>
                      setCustom((prev) => ({
                        ...prev,
                        wrappingId: selected ? null : w.id,
                      }))
                    }
                  >
                    <div className="wizard-card-media">
                      <img src={w.image} alt={w.name[lang]} loading="lazy" />
                      {selected && (
                        <span className="wizard-check">
                          <CheckIcon />
                        </span>
                      )}
                    </div>
                    <div className="wizard-card-body">
                      <h3>{w.name[lang]}</h3>
                      {(w.description.fa || w.description.en) && (
                        <p>{w.description[lang]}</p>
                      )}
                      {w.sample && (
                        <span className="sample-inline">
                          {strings.sampleBadge[lang]}
                        </span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        )}

        {/* Step 3: decorations */}
        {step === 2 && (
          <section aria-label={strings.stepDecorations[lang]}>
            <p className="section-lead">{strings.chooseDecorationsHelp[lang]}</p>
            <div className="wizard-grid wizard-grid--wide">
              {wizard.decorations.map((d) => {
                const selected = custom.decorationIds.includes(d.id)
                return (
                  <button
                    type="button"
                    className="wizard-card wizard-option"
                    key={d.id}
                    data-selected={selected ? 'true' : 'false'}
                    aria-pressed={selected}
                    onClick={() =>
                      setCustom((prev) => ({
                        ...prev,
                        decorationIds: selected
                          ? prev.decorationIds.filter((id) => id !== d.id)
                          : [...prev.decorationIds, d.id],
                      }))
                    }
                  >
                    <div className="wizard-card-media">
                      <img src={d.image} alt={d.name[lang]} loading="lazy" />
                      {selected && (
                        <span className="wizard-check">
                          <CheckIcon />
                        </span>
                      )}
                    </div>
                    <div className="wizard-card-body">
                      <h3>{d.name[lang]}</h3>
                      {(d.description.fa || d.description.en) && (
                        <p>{d.description[lang]}</p>
                      )}
                      {d.sample && (
                        <span className="sample-inline">
                          {strings.sampleBadge[lang]}
                        </span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
            <label className="field wizard-note-field">
              <span className="field-label">{strings.decorationsNoteLabel[lang]}</span>
              <textarea
                rows={3}
                value={custom.decorationsNote}
                onChange={(e) =>
                  setCustom((prev) => ({
                    ...prev,
                    decorationsNote: e.target.value,
                  }))
                }
                placeholder={strings.decorationsNotePlaceholder[lang]}
              />
            </label>
          </section>
        )}

        {/* Step 4: review */}
        {step === 3 && (
          <section className="review-box" aria-label={strings.stepReview[lang]}>
            <p className="section-lead">{strings.reviewHelp[lang]}</p>
            {totalFlowers === 0 && !wrapping && decorations.length === 0 ? (
              <p className="empty-state">{strings.reviewEmpty[lang]}</p>
            ) : (
              <div className="review-sections">
                <div className="review-block">
                  <h3>{strings.stepFlowers[lang]}</h3>
                  {selectedFlowers.length ? (
                    <ul className="review-list">
                      {selectedFlowers.map(({ flower, qty }) => (
                        <li key={flower.id}>
                          <span>{flower.name[lang]}</span>
                          <strong>× {qty}</strong>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="muted">{strings.noneInReview[lang]}</p>
                  )}
                </div>
                <div className="review-block">
                  <h3>{strings.stepWrapping[lang]}</h3>
                  <p>{wrapping ? wrapping.name[lang] : strings.noneInReview[lang]}</p>
                </div>
                <div className="review-block">
                  <h3>{strings.stepDecorations[lang]}</h3>
                  {decorations.length ? (
                    <ul className="review-list">
                      {decorations.map((d) => (
                        <li key={d.id}>{d.name[lang]}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="muted">{strings.noneInReview[lang]}</p>
                  )}
                  {custom.decorationsNote.trim() && (
                    <p className="detail-hint">{custom.decorationsNote}</p>
                  )}
                </div>
              </div>
            )}
            <div className="wizard-actions">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => goTo(0)}
              >
                {strings.stepFlowers[lang]}
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => goTo(1)}
              >
                {strings.stepWrapping[lang]}
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => goTo(2)}
              >
                {strings.stepDecorations[lang]}
              </button>
            </div>
          </section>
        )}

        <div className="wizard-nav">
          {step > 0 ? (
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => goTo(step - 1)}
            >
              <ArrowIcon />
              <span>{strings.prevStep[lang]}</span>
            </button>
          ) : (
            <a className="btn btn--ghost" href="#/catalog">
              <ArrowIcon />
              <span>{strings.backToCatalog[lang]}</span>
            </a>
          )}
          {step < STEPS.length - 1 ? (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => goTo(step + 1)}
            >
              <span>{strings.nextStep[lang]}</span>
              <ArrowIcon />
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => navigate('/order')}
            >
              <span>{strings.continueToOrder[lang]}</span>
              <ArrowIcon />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
