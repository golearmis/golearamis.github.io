import type { Lang } from '../i18n/strings'
import { strings } from '../i18n/strings'
import { getCategoryById } from '../services/contentRepository'
import type { Product } from '../types/catalog'
import { ArrowIcon } from './icons'

interface Props {
  product: Product
  lang: Lang
}

export function ProductCard({ product, lang }: Props) {
  const label = getCategoryById(product.categoryId)?.name[lang] ?? ''

  return (
    <article className="product-card">
      <a className="product-card-media" href={`#/product/${product.slug}`}>
        <img
          src={product.mainImage}
          alt={product.name[lang]}
          loading="lazy"
          decoding="async"
        />
        {product.sample && (
          <span className="badge-sample">{strings.sampleBadge[lang]}</span>
        )}
      </a>
      <div className="product-card-body">
        {label && <span className="product-card-category">{label}</span>}
        <h3 className="product-card-title">
          <a href={`#/product/${product.slug}`}>{product.name[lang]}</a>
        </h3>
        <p className="product-card-desc">{product.shortDescription[lang]}</p>
        <a className="product-card-link" href={`#/product/${product.slug}`}>
          <span>{strings.viewProduct[lang]}</span>
          <ArrowIcon />
        </a>
      </div>
    </article>
  )
}
