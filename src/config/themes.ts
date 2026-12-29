import type { Localized } from '../content/site'

export type ThemeId = 'garden' | 'blush' | 'noir'

export interface ThemeInfo {
  id: ThemeId
  name: Localized
  description: Localized
  swatches: [string, string, string, string]
}

export const themes: ThemeInfo[] = [
  {
    id: 'garden',
    name: { fa: 'باغ تازه', en: 'Fresh Garden' },
    description: {
      fa: 'کرم گرم، سبز گیاهی و کمی رز صورتی',
      en: 'Warm cream, botanical green and a hint of rose',
    },
    swatches: ['#faf8f4', '#eef2e9', '#3f6b4f', '#c46b7a'],
  },
  {
    id: 'blush',
    name: { fa: 'گل سرخ', en: 'Rose Blush' },
    description: {
      fa: 'عاجی لطیف، رزآلود و برای گرمای بیشتر',
      en: 'Soft ivory, dusty rose and warm berry tones',
    },
    swatches: ['#fdf7f4', '#f7e5e4', '#a64b62', '#b48a5a'],
  },
  {
    id: 'noir',
    name: { fa: 'مشکی و چوبی', en: 'Noir & Wood' },
    description: {
      fa: 'مشکی عمیق، چوب گردو و برنج گرم',
      en: 'Deep black, walnut wood and warm brass',
    },
    swatches: ['#12100e', '#2c211a', '#a9744f', '#e7d7c2'],
  },
]

export const defaultTheme: ThemeId = 'garden'
