import { useState } from 'react'
import { Lightbox, type LightboxImage } from '../components/Lightbox'
import { ProductCard } from '../components/ProductCard'
import { useOrder } from '../context/OrderContext'
import { strings, type Lang } from '../i18n/strings'
import { navigate } from '../hooks/useHashRoute'
import {
  getCategoryById,
  getProductBySlug,
  getRelatedProducts,
  getSettings,
} from '../services/contentRepository'
import { ArrowIcon, CheckIcon, CopyIcon } from '../components/icons'

interface Props {
  slug: string
  lang: Lang
}

export function ProductDetailPage({ slug, lang }: Props) {
  const product = getProductBySlug(slug)
  const { draft, startProductOrder, setCustomizationText } = useOrder()
  const [customText, setCustomText] = useState(
    draft.kind === 'product' && draft.productId === product?.id
      ? draft.customizationText ?? ''
      : '',
  )
  const [activeImage, setActiveImage] = useState<number | null>(null)
  const [shareState, setShareState] = useState<'idle' | 'copied'>('idle')

  if (!product) {
    return (
      <div className="page section">
        <div className="container empty-state">
          <p>{strings.noProducts[lang]}</p>
          <a className="btn btn--primary" href="#/catalog">
            {strings.backToCatalog[lang]}
          </a>
        </div>
      </div>
    )
  }

  const category = getCategoryById(product.categoryId)
  const images = Array.from(new Set([product.mainImage, ...product.images]))
  const lightboxImages: LightboxImage[] = images.map((src, i) => ({
    src,
    alt: `${product.name[lang]} — ${i + 1}`,
    caption: product.name[lang],
  }))
  const related = getRelatedProducts(product)

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name[lang], url })
        return
      }
      await navigator.clipboard.writeText(url)
      setShareState('copied')
      window.setTimeout(() => setShareState('idle'), 2000)
    } catch {
      // User cancelled share or clipboard unavailable.
    }
  }

  const continueOrder = () => {
    startProductOrder(product.id)
    setCustomizationText(customText)
    navigate('/order')
  }

  return (
    <div className="page section">
      <div className="container">
        <a className="back-link" href="#/catalog">
          <ArrowIcon />
          <span>{strings.backToCatalog[lang]}</span>
        </a>

        <div className="product-detail-grid">
          <div className="product-detail-media">
            <button
              type="button"
              className="product-main-photo"
              onClick={() => setActiveImage(0)}
              aria-label={`${strings.productPhotos[lang]}: ${product.name[lang]}`}
            >
              <img src={images[0]} alt={product.name[lang]} />
            </button>
            {images.length > 1 && (
              <div className="product-thumbs">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className="product-thumb"
                    onClick={() => setActiveImage(i)}
                    aria-label={`${strings.galleryOpen[lang]} ${i + 1}`}
                  >
                    <img src={src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="product-detail-info">
            <div className="detail-badges">
              {category && (
                <a
                  className="product-card-category"
                  href={`#/catalog/${category.slug}`}
                >
                  {category.name[lang]}
                </a>
              )}
              {product.sample && (
                <span className="badge-sample">{strings.sampleBadge[lang]}</span>
              )}
            </div>
            <h1 className="section-title">{product.name[lang]}</h1>
            <p className="section-lead">{product.shortDescription[lang]}</p>
            <p className="detail-description">{product.description[lang]}</p>

            {product.tags.length > 0 && (
              <div className="tag-list">
                {product.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <div className="detail-share">
              <button type="button" className="btn btn--ghost btn--sm" onClick={share}>
                {shareState === 'copied' ? <CheckIcon /> : <CopyIcon />}
                <span>
                  {shareState === 'copied'
                    ? strings.shareCopied[lang]
                    : strings.shareLabel[lang]}
                </span>
              </button>
              <a
                className="btn btn--ghost btn--sm"
                href={getSettings().instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {strings.instagramLabel[lang]}
              </a>
            </div>
          </div>
        </div>

        <div className="customization-box surface-wood">
          <h2 className="detail-section-title">{strings.customizationTitle[lang]}</h2>
          <p className="section-lead">{strings.customizationHelp[lang]}</p>
          {product.customizationInstructions && (
            <p className="detail-hint">
              {product.customizationInstructions[lang]}
            </p>
          )}
          <label className="field">
            <span className="field-label">{strings.customizationTitle[lang]}</span>
            <textarea
              rows={4}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder={strings.customizationPlaceholder[lang]}
            />
          </label>
          <button
            type="button"
            className="btn btn--primary"
            onClick={continueOrder}
          >
            {strings.orderThisProduct[lang]}
          </button>
        </div>

        {related.length > 0 && (
          <section className="related-section">
            <h2 className="section-title">{strings.relatedTitle[lang]}</h2>
            <div className="product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} lang={lang} />
              ))}
            </div>
          </section>
        )}
      </div>

      <Lightbox
        images={lightboxImages}
        index={activeImage}
        lang={lang}
        onClose={() => setActiveImage(null)}
        onChange={setActiveImage}
      />
    </div>
  )
}
