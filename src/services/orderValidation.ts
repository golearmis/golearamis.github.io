/** Iranian mobile number validation and input normalization for the order form. */

export const MOBILE_PATTERN = '09[0-9]{9}'
export const MOBILE_LENGTH = 11

/** Maps Persian and Arabic-Indic digits to ASCII so Persian keyboards work seamlessly. */
function toAsciiDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
}

export function normalizeMobileInput(value: string): string {
  return toAsciiDigits(value).replace(/\D/g, '').slice(0, MOBILE_LENGTH)
}

export function isValidMobile(value: string): boolean {
  return new RegExp(`^${MOBILE_PATTERN}$`).test(value.trim())
}
