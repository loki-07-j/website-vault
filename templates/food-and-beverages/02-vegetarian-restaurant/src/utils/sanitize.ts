/** Minimal input hygiene for the contact / reservation forms. */
export function sanitize(value: string): string {
  return value.replace(/[<>]/g, '').trim()
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function isPhone(value: string): boolean {
  return /^[+\d][\d\s-]{6,15}$/.test(value.trim())
}
