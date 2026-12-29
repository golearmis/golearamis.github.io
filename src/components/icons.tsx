import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export const FlowerMark = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 21v-9" />
    <path d="M12 15c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6Z" />
    <path d="M12 13.5c3.5 0 6-2.5 6-6-3.5 0-6 2.5-6 6Z" />
    <circle cx="12" cy="6.5" r="2.6" />
    <path d="M8.5 21h7" />
  </svg>
)

export const InstagramIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
)

export const WhatsAppIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M20.5 11.7a8.5 8.5 0 0 1-12.4 7.5L3.5 20.5l1.4-4.5a8.5 8.5 0 1 1 15.6-4.3Z" />
    <path d="M9 9.2c.3-.4.6-.4.9-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.3.4c.4.8 1.1 1.5 1.9 1.9l.4-.3c.2-.2.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .3 0 .6-.4.9-.4.4-1 .5-1.6.3-2.6-.8-4.7-2.9-5.5-5.5-.2-.6-.1-1.2.3-1.6Z" />
  </svg>
)

export const TelegramIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m21 4-3.2 15.2c-.2 1-.9 1.2-1.8.7l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.4 9.8-8.9c.4-.4-.1-.6-.6-.2L7.2 12.1 2 10.6c-1.1-.3-1.1-1.1.2-1.6L19.6 3c.9-.3 1.7.2 1.4 1Z" />
  </svg>
)

export const PhoneIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6.6 3.5h3l1.4 3.6-2 1.5a12.5 12.5 0 0 0 6.4 6.4l1.5-2 3.6 1.4v3c0 1-.8 1.8-1.8 1.7C10.4 18.3 5.7 13.6 4.9 5.3c-.1-1 .7-1.8 1.7-1.8Z" />
  </svg>
)

export const MapPinIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="2.8" />
  </svg>
)

export const PaletteIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-.8-.4-1.3-.4-2 0-.9.7-1.5 1.6-1.5H17a4 4 0 0 0 4-4c0-4.7-4-8.5-9-8.5Z" />
    <circle cx="7.5" cy="11" r="1" fill="currentColor" stroke="none" />
    <circle cx="10" cy="7" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="7.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export const ArrowIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
)

export const ArrowDownIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 5v14" />
    <path d="m6 13 6 6 6-6" />
  </svg>
)

export const ChevronIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m9 18 6-6-6-6" />
  </svg>
)

export const CloseIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)

export const CheckIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m4 12 5 5L20 6" />
  </svg>
)

export const CopyIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
)

export const ClockIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>
)

export const BouquetIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 14V8" />
    <circle cx="12" cy="6" r="2" />
    <circle cx="8.5" cy="8.5" r="2" />
    <circle cx="15.5" cy="8.5" r="2" />
    <path d="M12 13c-3 0-5-2-5-4.5M12 13c3 0 5-2 5-4.5" />
    <path d="m7 13 5 8 5-8-5 2-5-2Z" />
  </svg>
)

export const BoxIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M3 9h18l-1.5 11h-15L3 9Z" />
    <path d="M3 9 6 4h12l3 5" />
    <path d="M12 4v5" />
    <path d="M9 14c1-2 2-3 3-3s2 1 3 3" />
  </svg>
)

export const CeremonyIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 21v-7" />
    <path d="M12 14c-3.5 0-6-2-6-5.5C9.5 8.5 12 10.5 12 14Z" />
    <path d="M12 14c3.5 0 6-2 6-5.5C14.5 8.5 12 10.5 12 14Z" />
    <circle cx="12" cy="6" r="2.2" />
    <path d="M8 21h8" />
  </svg>
)

export const PlantIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M7 15h10l-1.2 5H8.2L7 15Z" />
    <path d="M12 15V7" />
    <path d="M12 11c-3 0-5-1.5-5-4 3 0 5 1.5 5 4Z" />
    <path d="M12 9c3 0 5-1.5 5-4-3 0-5 1.5-5 4Z" />
  </svg>
)
