// Strip HTML tags and dangerous characters from user input
export function sanitizeText(input: string): string {
  return input
    .replace(/<[^>]*>/g, '')
    .replace(/[<>"'`]/g, '')
    .trim()
}

// Validate email format
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Validate phone number (basic)
export function isValidPhone(phone: string): boolean {
  return /^[\d\s\-\+\(\)]{7,15}$/.test(phone)
}

// Sanitize and truncate text for display
export function truncate(text: string, maxLength: number): string {
  const clean = sanitizeText(text)
  if (clean.length <= maxLength) return clean
  return clean.slice(0, maxLength).trimEnd() + '…'
}

// Format Indian price
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// Format date for blog posts
export function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    year:  'numeric',
    month: 'long',
    day:   'numeric',
  }).format(new Date(dateStr))
}
