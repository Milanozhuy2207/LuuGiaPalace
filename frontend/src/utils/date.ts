export function getLocalIsoDate(offsetDays = 0): string {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() + offsetDays)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getTodayIso(): string {
  return getLocalIsoDate(0)
}

export function getDefaultPartyDateIso(daysAhead = 7): string {
  return getLocalIsoDate(daysAhead)
}

export function isPastIsoDate(isoDate: string): boolean {
  if (!isoDate) return false
  return isoDate < getTodayIso()
}

export function formatIsoToVn(isoDate: string): string {
  const [y, m, d] = isoDate.split('-')
  if (!y || !m || !d) return isoDate
  return `${d}/${m}/${y}`
}

/**
 * Chuẩn hóa SĐT Việt Nam trên Mobile (xử lý +84, 84..., dấu cách, ngoặc, ký tự ẩn Unicode từ iPhone Autofill)
 */
export function normalizeVietnamesePhone(phone: string): string {
  const digits = String(phone || '').replace(/\D/g, '')
  if (/^84(3|5|7|8|9)\d{8}$/.test(digits)) {
    return `0${digits.slice(2)}`
  }
  if (/^0084(3|5|7|8|9)\d{8}$/.test(digits)) {
    return `0${digits.slice(4)}`
  }
  return digits
}

export function isValidVietnamesePhone(phone: string): boolean {
  const normalized = normalizeVietnamesePhone(phone)
  return /^0(3|5|7|8|9)\d{8}$/.test(normalized)
}
