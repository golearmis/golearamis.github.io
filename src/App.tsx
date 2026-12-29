import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { DemoModal } from './components/DemoModal'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { InstagramIcon, MapPinIcon, WhatsAppIcon } from './components/icons'
import { Location } from './components/Location'
import { site } from './content/site'
import { OrderProvider } from './context/OrderContext'
import { usePreferences } from './hooks/usePreferences'
import { useHashRoute } from './hooks/useHashRoute'
import { useScrollReveal } from './hooks/useMotion'
import { getWhatsAppDirectUrl } from './services/contentRepository'
import { strings } from './i18n/strings'
import { BuilderPage } from './pages/BuilderPage'
import { CatalogPage } from './pages/CatalogPage'
import { OrderPage } from './pages/OrderPage'
import { ProductDetailPage } from './pages/ProductDetailPage'

// Tree-shaken out of the production bundle entirely.
const CmsPage = import.meta.env.DEV
  ? lazy(() => import('./pages/CmsPage'))
  : null

const DEMO_SEEN_KEY = 'aramis-demo-seen'

function HomePage({ lang }: { lang: 'fa' | 'en' }) {
  return (
    <>
      <Hero lang={lang} />
      <About lang={lang} />
      <Gallery lang={lang} />
      <Location lang={lang} />
      <Contact lang={lang} />
    </>
  )
}

export default function App() {
  const {
    theme,
    lang,
    demoMode,
    setTheme,
    setLang,
    setDemoMode,
    reset,
  } = usePreferences()
  const [demoOpen, setDemoOpen] = useState(false)
  const route = useHashRoute()
  useScrollReveal(window.location.hash)
  const whatsappDirect = getWhatsAppDirectUrl()

  // Show the demo modal once per browser session so the color systems are discoverable.
  useEffect(() => {
    try {
      if (!sessionStorage.getItem(DEMO_SEEN_KEY)) {
        setDemoOpen(true)
        sessionStorage.setItem(DEMO_SEEN_KEY, 'yes')
      }
    } catch {
      // sessionStorage disabled — header button still opens the demo modal.
    }
  }, [])

  const closeDemo = useCallback(() => setDemoOpen(false), [])

  return (
    <OrderProvider>
      <a className="skip-link" href="#main">
        {strings.skipToContent[lang]}
      </a>

      <Header
        lang={lang}
        demoMode={demoMode}
        route={route}
        onLangChange={setLang}
        onOpenDemo={() => setDemoOpen(true)}
      />

      {demoMode && !demoOpen && (
        <div className="demo-badge" aria-live="polite">
          {strings.demoActiveBadge[lang]}
        </div>
      )}

      <main id="main">
        {route.name === 'home' && <HomePage lang={lang} />}
        {route.name === 'catalog' && (
          <CatalogPage
            key={route.categorySlug ?? 'all'}
            lang={lang}
            categorySlug={route.categorySlug}
          />
        )}
        {route.name === 'product' && (
          <ProductDetailPage key={route.slug} lang={lang} slug={route.slug} />
        )}
        {route.name === 'builder' && <BuilderPage lang={lang} />}
        {route.name === 'order' && <OrderPage lang={lang} />}
        {route.name === 'cms' &&
          CmsPage && (
            <Suspense fallback={null}>
              <CmsPage lang={lang} />
            </Suspense>
          )}
      </main>

      <Footer lang={lang} />

      <div className="mobile-bar" aria-label={strings.contactTitle[lang]}>
        {whatsappDirect ? (
          <a
            className="btn btn--primary"
            href={whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            <span>{strings.whatsappLabel[lang]}</span>
          </a>
        ) : (
          <a
            className="btn btn--primary"
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
            <span>{strings.instagramLabel[lang]}</span>
          </a>
        )}
        <a
          className="btn btn--ghost"
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <InstagramIcon />
          <span>{strings.instagramLabel[lang]}</span>
        </a>
        <a
          className="btn btn--ghost"
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MapPinIcon />
          <span>{strings.mapsShort[lang]}</span>
        </a>
      </div>

      <DemoModal
        open={demoOpen}
        theme={theme}
        lang={lang}
        demoMode={demoMode}
        onClose={closeDemo}
        onThemeChange={setTheme}
        onLangChange={setLang}
        onDemoModeChange={setDemoMode}
        onReset={reset}
      />
    </OrderProvider>
  )
}
