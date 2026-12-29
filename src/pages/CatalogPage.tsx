import { useMemo, useState } from 'react'
import { ProductCard } from '../components/ProductCard'
import { strings, type Lang } from '../i18n/strings'
import { getCategories, getProducts } from '../services/contentRepository'

interface Props {
  lang: Lang
  categorySlug?: string
}

export function CatalogPage({ lang, categorySlug }: Props) {
  const [query, setQuery] = useState('')
  const categories = getCategories()
  const products = getProducts()
  const activeCategory = categories.find((c) => c.slug === categorySlug)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      if (activeCategory && p.categoryId !== activeCategory.id) return false
      if (!q) return true
      const haystack = [
        p.name.fa,
        p.name.en,
        p.shortDescription.fa,
        p.shortDescription.en,
        p.description.fa,
        p.description.en,
        ...p.tags,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [activeCategory, products, query])

  return (
    <div className="page section">
      <div className="container">
        <span className="eyebrow">{strings.catalogEyebrow[lang]}</span>
        <h1 className="section-title">{strings.catalogTitle[lang]}</h1>
        <p className="section-lead">{strings.catalogSubtitle[lang]}</p>

        <div className="catalog-toolbar">
          <div className="category-pills" role="group" aria-label={strings.allCategories[lang]}>
            <a
              className="pill"
              href="#/catalog"
              aria-current={!activeCategory ? 'true' : undefined}
            >
              {strings.allCategories[lang]}
            </a>
            {categories.map((c) => (
              <a
                key={c.id}
                className="pill"
                href={`#/catalog/${c.slug}`}
                aria-current={activeCategory?.id === c.id ? 'true' : undefined}
              >
                {c.name[lang]}
              </a>
            ))}
          </div>
          <label className="search-field">
            <span className="sr-only">{strings.searchLabel[lang]}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={strings.searchPlaceholder[lang]}
            />
          </label>
        </div>

        {activeCategory && (
          <p className="category-description">{activeCategory.description[lang]}</p>
        )}

        {visible.length ? (
          <div className="product-grid">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} lang={lang} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>{strings.noProducts[lang]}</p>
            <button
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => setQuery('')}
            >
              {strings.clearFilters[lang]}
            </button>
          </div>
        )}

        <div className="builder-cta surface-wood">
          <div>
            <span className="eyebrow">{strings.builderEyebrow[lang]}</span>
            <h2 className="section-title">{strings.builderTitle[lang]}</h2>
            <p className="section-lead">{strings.builderSubtitle[lang]}</p>
          </div>
          <a className="btn btn--primary" href="#/builder">
            {strings.startCustomOrder[lang]}
          </a>
        </div>
      </div>
    </div>
  )
}
