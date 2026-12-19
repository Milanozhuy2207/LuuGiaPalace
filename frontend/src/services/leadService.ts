import { BRAND_INFO } from '../data/mockData'
import { trackGenerateLead } from '../utils/analytics'
import { normalizeVietnamesePhone } from '../utils/date'

export interface LeadSubmissionPayload {
  leadId: string
  customerName: string
  phone: string
  eventType: string
  guestCountLabel: string
  roomCode: string
  roomFloorLabel: string
  expectedDate: string
  timeSlot: string
  promoNote: string
  note: string
  source: string
  consentAccepted: boolean
  honeypot?: string
}

export interface LeadSubmissionResult {
  status: 'sent' | 'not_configured' | 'failed'
  message: string
  zaloUrl: string
}

const WEBHOOK_URL = (import.meta.env.VITE_LEAD_WEBHOOK_URL as string | undefined)?.trim() ?? ''
const RATELIMIT_STORAGE_KEY = 'lgp_lead_rl_v2'
const COOLDOWN_MS = 20_000 // Chặn bấm gửi lặp cùng 1 SĐT trong 20 giây (chống double-click / spam nhanh)
const WINDOW_MS = 5 * 60_000 // Cửa sổ 5 phút
const MAX_PER_WINDOW = 12 // Tối đa 12 yêu cầu / 5 phút trên 1 trình duyệt (chống flood nhưng không chặn khi test/demo)

interface RateLimitEntry {
  ts: number
  phone: string
}

function checkClientRateLimit(cleanPhone: string): { allowed: true } | { allowed: false; reason: string } {
  try {
    localStorage.removeItem('lgp_lead_rl_v1')
    const now = Date.now()
    const raw = localStorage.getItem(RATELIMIT_STORAGE_KEY)
    const entries: RateLimitEntry[] = raw ? (JSON.parse(raw) as RateLimitEntry[]) : []
    const recent = entries.filter((item) => now - item.ts < WINDOW_MS)

    const lastSamePhone = recent.find((item) => item.phone === cleanPhone && now - item.ts < COOLDOWN_MS)
    if (lastSamePhone) {
      const remainSec = Math.max(3, Math.ceil((COOLDOWN_MS - (now - lastSamePhone.ts)) / 1000))
      return {
        allowed: false,
        reason: `Yêu cầu của số ${cleanPhone} vừa được ghi nhận. Vui lòng đợi ${remainSec} giây trước khi gửi lại hoặc bấm Chat Zalo / gọi Hotline bên dưới để được hỗ trợ ngay.`,
      }
    }

    if (recent.length >= MAX_PER_WINDOW) {
      return {
        allowed: false,
        reason:
          'Bạn đã gửi nhiều yêu cầu liên tiếp trong thời gian ngắn. Để được hỗ trợ nhanh nhất, vui lòng gọi trực tiếp Hotline 038 983 9719 hoặc bấm Chat Zalo bên dưới.',
      }
    }

    return { allowed: true }
  } catch {
    return { allowed: true }
  }
}

function recordClientSubmission(cleanPhone: string): void {
  try {
    const now = Date.now()
    const raw = localStorage.getItem(RATELIMIT_STORAGE_KEY)
    const entries: RateLimitEntry[] = raw ? (JSON.parse(raw) as RateLimitEntry[]) : []
    const next = [...entries.filter((item) => now - item.ts < WINDOW_MS), { ts: now, phone: cleanPhone }]
    localStorage.setItem(RATELIMIT_STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage restriction errors
  }
}

export function isLeadWebhookConfigured(): boolean {
  return WEBHOOK_URL.length > 0 && /^https?:\/\//i.test(WEBHOOK_URL)
}

export function buildZaloLeadUrl(payload: Partial<LeadSubmissionPayload>): string {
  const cleanPhone = BRAND_INFO.hotlinePrimary.replace(/\s/g, '')
  void payload
  return `https://zalo.me/${cleanPhone}`
}

export function buildZaloSummaryText(payload: LeadSubmissionPayload): string {
  return [
    `Xin chào Lưu Gia Palace, tôi muốn tư vấn đặt tiệc:`,
    `- Họ tên: ${payload.customerName}`,
    `- SĐT: ${payload.phone}`,
    `- Loại tiệc: ${payload.eventType}`,
    `- Dự kiến: ${payload.expectedDate} (${payload.timeSlot}) · ${payload.guestCountLabel}`,
    payload.roomCode ? `- Không gian quan tâm: ${payload.roomCode} (${payload.roomFloorLabel})` : '',
    payload.note ? `- Ghi chú: ${payload.note}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

export function normalizeGuestCountLabel(
  raw: string,
  fallback = 'Chưa rõ số lượng khách',
): string {
  const cleaned = raw.replace(/~\s*/g, '').replace(/\s{2,}/g, ' ').trim()
  if (!cleaned) return fallback
  if (/^\d+(\s*[-–]\s*\d+)?$/.test(cleaned)) {
    return `${cleaned.replace(/\s*[-–]\s*/, ' – ')} khách`
  }
  if (/\d+\s*người$/i.test(cleaned)) {
    return cleaned.replace(/người$/i, 'khách').replace(/\s{2,}/g, ' ').trim()
  }
  return cleaned
}

export function estimateGuestCount(raw: string): number {
  const lower = raw.toLowerCase().replace(/~/g, '').trim()
  if (!lower) return 0
  const overMatch = lower.match(/(?:trên|>)\s*(\d+)/)
  if (overMatch) return Number(overMatch[1]) + 10
  const tableMatch = lower.match(/(\d+)\s*bàn/)
  if (tableMatch) return Number(tableMatch[1]) * 10
  const nums = lower.match(/\d+/g)
  if (nums && nums.length > 0) {
    return Math.max(...nums.map(Number))
  }
  return 0
}

export async function submitLeadToServer(
  payload: LeadSubmissionPayload,
): Promise<LeadSubmissionResult> {
  const cleanPhone = normalizeVietnamesePhone(payload.phone)
  const sanitizedPayload: LeadSubmissionPayload = {
    ...payload,
    phone: cleanPhone || payload.phone.trim(),
    guestCountLabel: normalizeGuestCountLabel(payload.guestCountLabel),
  }
  const zaloUrl = buildZaloLeadUrl(sanitizedPayload)

  // Lớp 1 chống bot tự động: Honeypot ẩn (người thật không bao giờ điền ô này)
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return {
      status: 'failed',
      message: 'Yêu cầu không hợp lệ. Vui lòng liên hệ trực tiếp qua Zalo hoặc Hotline.',
      zaloUrl,
    }
  }

  // Lớp 2 chống gửi spam liên tục trên trình duyệt
  const rl = checkClientRateLimit(cleanPhone)
  if (!rl.allowed) {
    return {
      status: 'failed',
      message: rl.reason,
      zaloUrl,
    }
  }

  if (!isLeadWebhookConfigured()) {
    return {
      status: 'not_configured',
      message:
        'Kênh tiếp nhận tự động đang trong quá trình kết nối với hệ thống nhà hàng. Vui lòng bấm nút Chat Zalo bên dưới hoặc gọi trực tiếp Hotline để Sale giữ lịch và báo giá ngay.',
      zaloUrl,
    }
  }

  const controller = new AbortController()
  // Tăng timeout lên 20s để mạng 4G trên điện thoại + Apps Script cold-start + gửi Email HTML luôn hoàn tất ổn định
  const timeoutId = window.setTimeout(() => controller.abort(), 20000)

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      // credentials: 'omit' tránh lỗi CORS/redirect trên iPhone Safari & Zalo WebView khi trình duyệt có sẵn cookie Google
      credentials: 'omit',
      redirect: 'follow',
      // Dùng text/plain giúp tương thích Google Apps Script Web App không bị lỗi CORS preflight
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        ...sanitizedPayload,
        hp: payload.honeypot ?? '',
        submittedAt: new Date().toISOString(),
        consentPolicyVersion: '2026-01',
        pageUrl: window.location.href,
      }),
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const text = await response.text()

    // Chỉ bọc try/catch riêng cho JSON.parse; nếu Apps Script trả về ok === false thì LUÔN báo lỗi rõ ràng
    let parsed: { ok?: boolean; error?: string } | null = null
    try {
      parsed = JSON.parse(text) as { ok?: boolean; error?: string }
    } catch {
      // Nếu Google Apps Script trả HTML redirect hoặc plain text ở HTTP 200 thì vẫn chấp nhận
    }

    if (parsed && parsed.ok === false) {
      return {
        status: 'failed',
        message:
          parsed.error ||
          'Hệ thống chưa thể ghi nhận thông tin do thiếu trường bắt buộc hoặc thao tác quá nhanh. Vui lòng kiểm tra lại hoặc bấm Chat Zalo / gọi Hotline bên dưới.',
        zaloUrl,
      }
    }

    recordClientSubmission(cleanPhone)
    trackGenerateLead({
      leadId: sanitizedPayload.leadId,
      source: sanitizedPayload.source,
      eventType: sanitizedPayload.eventType,
      roomCode: sanitizedPayload.roomCode,
      guestCountLabel: sanitizedPayload.guestCountLabel,
    })

    return {
      status: 'sent',
      message: `Đã gửi yêu cầu giữ lịch #${payload.leadId} & thông báo tới bộ phận tư vấn Lưu Gia Palace. Sale trực ca sẽ liên hệ qua điện thoại/Zalo trong khung giờ 09h00 – 22h30.`,
      zaloUrl,
    }
  } catch {
    return {
      status: 'failed',
      message:
        'Kết nối gửi form tạm thời bị gián đoạn. Để không bị lỡ lịch phòng đẹp, anh/chị vui lòng bấm Chat Zalo hoặc gọi Hotline bên dưới để được hỗ trợ ngay.',
      zaloUrl,
    }
  } finally {
    window.clearTimeout(timeoutId)
  }
}
