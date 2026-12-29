import { site } from '../content/site'
import { useScrolled } from '../hooks/useMotion'
import type { Route } from '../hooks/useHashRoute'
import { strings, type Lang } from '../i18n/strings'
import { FlowerMark, PaletteIcon } from './icons'

interface Props {
  lang: Lang
  demoMode: boolean
  route: Route
  onLangChange: (lang: Lang) => void
  onOpenDemo: () => void
}

const navLinks = [
  { href: '#/catalog', key: 'navCatalog' as const },
  { href: '#/builder', key: 'navBuilder' as const },
  { href: '#about', key: 'navAbout' as const },
  { href: '#gallery', key: 'navGallery' as const },
  { href: '#location', key: 'navLocation' as const },
  { href: '#contact', key: 'navContact' as const },
]

function isActive(href: string, route: Route): boolean {
  if (href === '#/catalog') {
    return route.name === 'catalog' || route.name === 'product'
  }
  if (href === '#/builder') return route.name === 'builder'
  if (href === '#/order') return route.name === 'order'
  return route.name === 'home' && `#${route.anchor ?? ''}` === href
}

export function Header({
  lang,
  demoMode,
  route,
  onLangChange,
  onOpenDemo,
}: Props) {
  const scrolled = useScrolled()

  return (
    <>
      <header className="site-header" data-scrolled={scrolled ? 'true' : 'false'}>
        <div className="container header-inner">
          <a className="brand" href="#/" aria-label={site.name[lang]}>
            <span className="brand-mark">
              <FlowerMark />
            </span>
            <span>
              <span className="brand-name">{site.name[lang]}</span>
              <span className="brand-sub">{site.branch[lang]}</span>
            </span>
          </a>

          <nav className="site-nav" aria-label={lang === 'fa' ? 'ناوبری' : 'Navigation'}>
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href, route) ? 'page' : undefined}
              >
                {strings[item.key][lang]}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label="Language">
              <button
                type="button"
                aria-pressed={lang === 'fa'}
                onClick={() => onLangChange('fa')}
                lang="fa"
              >
                فا
              </button>
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => onLangChange('en')}
                lang="en"
              >
                EN
              </button>
            </div>
            <button
              type="button"
              className="demo-trigger"
              data-active={demoMode ? 'true' : 'false'}
              onClick={onOpenDemo}
              aria-label={strings.demoButton[lang]}
            >
              <PaletteIcon />
              <span>{strings.demoButton[lang]}</span>
            </button>
          </div>
        </div>
      </header>

      <nav className="shop-nav" aria-label={lang === 'fa' ? 'بخش‌های فروشگاه' : 'Shop sections'}>
        <div className="container shop-nav-inner">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href, route) ? 'page' : undefined}
            >
              {strings[item.key][lang]}
            </a>
          ))}
          {import.meta.env.DEV && (
            <a
              href="#/dev/cms"
              className="shop-nav-dev"
              aria-current={route.name === 'cms' ? 'page' : undefined}
            >
              {strings.navCms[lang]}
            </a>
          )}
        </div>
      </nav>
    </>
  )
}
