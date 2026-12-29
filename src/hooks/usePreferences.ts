import { useCallback, useEffect, useState } from 'react'
import { defaultTheme, type ThemeId } from '../config/themes'
import type { Lang } from '../i18n/strings'
import { site } from '../content/site'

const THEME_KEY = 'aramis-theme'
const LANG_KEY = 'aramis-lang'
const DEMO_KEY = 'aramis-demo'

const isTheme = (value: string | null): value is ThemeId =>
  value === 'garden' || value === 'blush' || value === 'noir'

const read = (key: string) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Ignore storage errors (private browsing, disabled storage).
  }
}

export function usePreferences() {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    const stored = read(THEME_KEY)
    return isTheme(stored) ? stored : defaultTheme
  })
  const [lang, setLangState] = useState<Lang>(() =>
    read(LANG_KEY) === 'en' ? 'en' : 'fa',
  )
  const [demoMode, setDemoModeState] = useState<boolean>(
    () => read(DEMO_KEY) === 'on',
  )

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    write(THEME_KEY, theme)

    const metaTheme = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    )
    if (metaTheme) {
      metaTheme.content = getComputedStyle(root)
        .getPropertyValue('--bg')
        .trim()
    }
  }, [theme])

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'fa' ? 'rtl' : 'ltr'
    write(LANG_KEY, lang)

    const title = `${site.name[lang]} | ${site.city[lang]}`
    const description =
      lang === 'fa'
        ? 'گلفروشی آرامیس در اردبیل — گل‌های تازه، دسته گل و گل‌آرایی. از طریق اینستاگرام با ما در ارتباط باشید و مسیر ما را در نقشه پیدا کنید.'
        : 'Aramis Flower Shop in Ardabil — fresh flowers, bouquets and floral arrangements. Message us on Instagram or find us on the map.'

    document.title = title
    const metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (metaDesc) metaDesc.content = description
    const ogTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    )
    if (ogTitle) ogTitle.content = title
    const ogDesc = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    )
    if (ogDesc) ogDesc.content = description
  }, [lang])

  useEffect(() => {
    write(DEMO_KEY, demoMode ? 'on' : 'off')
  }, [demoMode])

  const setTheme = useCallback((value: ThemeId) => setThemeState(value), [])
  const setLang = useCallback((value: Lang) => setLangState(value), [])
  const setDemoMode = useCallback(
    (value: boolean) => setDemoModeState(value),
    [],
  )
  const reset = useCallback(() => {
    setThemeState(defaultTheme)
    setLangState('fa')
    setDemoModeState(false)
  }, [])

  return {
    theme,
    lang,
    demoMode,
    setTheme,
    setLang,
    setDemoMode,
    reset,
  }
}
