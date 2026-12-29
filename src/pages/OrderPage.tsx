import { useMemo, useRef, useState, type FormEvent } from 'react'
import {
  ArrowIcon,
  InstagramIcon,
  TelegramIcon,
  WhatsAppIcon,
} from '../components/icons'
import { useOrder } from '../context/OrderContext'
import { strings, type Lang } from '../i18n/strings'
import {
  getProductById,
  getSettings,
  getTelegramUrl,
} from '../services/contentRepository'
import {
  MOBILE_LENGTH,
  MOBILE_PATTERN,
  isValidMobile,
  normalizeMobileInput,
} from '../services/orderValidation'
import {
  buildOrderMessage,
  getTelegramShareUrl,
  getWhatsAppOrderUrl,
} from '../services/whatsappOrder'

interface Props {
  lang: Lang
}

export function OrderPage({ lang }: Props) {
  const { draft, setDraft, clear } = useOrder()
  const message = useMemo(() => buildOrderMessage(draft, lang), [draft, lang])
  const whatsappUrl = getWhatsAppOrderUrl(draft, lang)
  const [channelHint, setChannelHint] = useState<string | null>(null)
  const [attempted, setAttempted] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  if (!draft.kind) {
    return (
      <div className="page section">
        <div className="container empty-state">
          <p>{strings.noOrderSelected[lang]}</p>
          <div className="hero-actions">
            <a className="btn btn--primary" href="#/catalog">
              {strings.browseProducts[lang]}
            </a>
            <a className="btn btn--ghost" href="#/builder">
              {strings.startCustomOrder[lang]}
            </a>
          </div>
        </div>
      </div>
    )
  }

  const product =
    draft.kind === 'product' && draft.productId
      ? getProductById(draft.productId)
      : undefined
  const editHref =
    draft.kind === 'product' && product
      ? `#/product/${product.slug}`
      : '#/builder'
  const settings = getSettings()
  const telegramUrl = getTelegramUrl()
  const isDelivery = draft.deliveryMethod === 'delivery'
  const mobileValid = isValidMobile(draft.mobileNumber ?? '')
  const addressValid = !isDelivery || Boolean(draft.deliveryInfo?.trim())

  const ensureValid = () => {
    setAttempted(true)
    return formRef.current ? formRef.current.reportValidity() : false
  }

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message)
    } catch {
      // Clipboard unavailable — the message stays visible for manual copying.
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setAttempted(true)
    if (!formRef.current?.reportValidity() || !whatsappUrl) return
    // Explicit click only; never opens automatically.
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  const openTelegram = async () => {
    if (!ensureValid()) return
    await copyMessage()
    setChannelHint(
      telegramUrl ? strings.copyMessage[lang] : strings.telegramShareHint[lang],
    )
    window.open(
      telegramUrl || getTelegramShareUrl(message),
      '_blank',
      'noopener,noreferrer',
    )
  }

  const openInstagram = async () => {
    if (!ensureValid()) return
    await copyMessage()
    setChannelHint(strings.instagramCopyHint[lang])
    window.open(settings.instagramUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="page section">
      <div className="container order-layout">
        <span className="eyebrow">{strings.orderEyebrow[lang]}</span>
        <h1 className="section-title">{strings.orderTitle[lang]}</h1>
        <p className="section-lead">{strings.orderHelp[lang]}</p>

        <form
          ref={formRef}
          className="order-form"
          onSubmit={submit}
          onInvalid={() => setAttempted(true)}
        >
          <label className="field">
            <span className="field-label">
              {strings.nameLabel[lang]} <span className="required">*</span>
            </span>
            <input
              type="text"
              required
              autoComplete="name"
              value={draft.customerName ?? ''}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, customerName: e.target.value }))
              }
              placeholder={strings.namePlaceholder[lang]}
            />
          </label>

          <label className="field">
            <span className="field-label">
              {strings.mobileLabel[lang]} <span className="required">*</span>
            </span>
            <input
              type="tel"
              required
              inputMode="numeric"
              pattern={MOBILE_PATTERN}
              maxLength={MOBILE_LENGTH}
              autoComplete="tel-national"
              title={strings.mobileHint[lang]}
              value={draft.mobileNumber ?? ''}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  mobileNumber: normalizeMobileInput(e.target.value),
                }))
              }
              placeholder={strings.mobilePlaceholder[lang]}
            />
            {attempted && !mobileValid ? (
              <span className="field-error" role="alert">
                {strings.mobileInvalid[lang]}
              </span>
            ) : (
              <span className="field-hint">{strings.mobileHint[lang]}</span>
            )}
          </label>

          <fieldset className="order-fieldset">
            <legend className="field-label">
              {strings.deliveryMethodLabel[lang]}{' '}
              <span className="required">*</span>
            </legend>
            <div className="delivery-options">
              <label
                className={`delivery-option${!isDelivery ? ' is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="deliveryMethod"
                  value="pickup"
                  checked={!isDelivery}
                  onChange={() =>
                    setDraft((prev) => ({ ...prev, deliveryMethod: 'pickup' }))
                  }
                />
                <span className="delivery-option-body">
                  <strong>{strings.pickupOption[lang]}</strong>
                  <small>{strings.pickupHint[lang]}</small>
                </span>
              </label>
              <label
                className={`delivery-option${isDelivery ? ' is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="deliveryMethod"
                  value="delivery"
                  checked={isDelivery}
                  onChange={() =>
                    setDraft((prev) => ({ ...prev, deliveryMethod: 'delivery' }))
                  }
                />
                <span className="delivery-option-body">
                  <strong>{strings.deliveryOption[lang]}</strong>
                  <small>{strings.deliveryHint[lang]}</small>
                </span>
              </label>
            </div>
          </fieldset>

          {isDelivery && (
            <label className="field field--address">
              <span className="field-label">
                {strings.deliveryAddressLabel[lang]}{' '}
                <span className="required">*</span>
              </span>
              <input
                type="text"
                data-field="delivery-address"
                required
                autoComplete="street-address"
                value={draft.deliveryInfo ?? ''}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, deliveryInfo: e.target.value }))
                }
                placeholder={strings.deliveryAddressPlaceholder[lang]}
              />
              {attempted && !addressValid && (
                <span className="field-error" role="alert">
                  {strings.deliveryAddressRequired[lang]}
                </span>
              )}
            </label>
          )}

          <label className="field">
            <span className="field-label">
              {strings.instructionsLabel[lang]}
            </span>
            <textarea
              rows={3}
              value={draft.additionalInstructions ?? ''}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  additionalInstructions: e.target.value,
                }))
              }
              placeholder={strings.instructionsPlaceholder[lang]}
            />
          </label>

          <p className="detail-hint">{strings.orderPrivacyHint[lang]}</p>

          <div className="order-preview">
            <span className="field-label">
              {strings.messagePreview[lang]}
            </span>
            <pre>{message}</pre>
          </div>

          {whatsappUrl ? (
            <div className="hero-actions">
              <button type="submit" className="btn btn--primary">
                <WhatsAppIcon />
                <span>{strings.sendWhatsApp[lang]}</span>
              </button>
              <a className="btn btn--ghost" href={editHref}>
                <ArrowIcon />
                <span>{strings.editSelection[lang]}</span>
              </a>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={clear}
              >
                {strings.startOver[lang]}
              </button>
            </div>
          ) : (
            <div className="notice-box">
              <strong>{strings.whatsappUnsetTitle[lang]}</strong>
              <p>{strings.whatsappUnsetBody[lang]}</p>
            </div>
          )}

          <div className="order-channels">
            <span className="order-channels-label">
              {strings.sendChannelsLabel[lang]}
            </span>
            <div className="order-channel-row">
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={openTelegram}
              >
                <TelegramIcon />
                <span>{strings.sendTelegram[lang]}</span>
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={openInstagram}
              >
                <InstagramIcon />
                <span>{strings.instagramAction[lang]}</span>
              </button>
            </div>
            {channelHint && (
              <p className="order-channel-hint" role="status">
                {channelHint}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
