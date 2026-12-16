import { BRAND_INFO } from '../data/mockData'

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
}

export interface LeadSubmissionResult {
  status: 'sent' | 'not_configured' | 'failed'
  message: string
  zaloUrl: string
}

const WEBHOOK_URL = (import.meta.env.VITE_LEAD_WEBHOOK_URL as string | undefined)?.trim() ?? ''

export function isLeadWebhookConfigured(): boolean {
  return WEBHOOK_URL.length > 0 && /^https?:\/\//i.test(WEBHOOK_URL)
}

export function buildZaloLeadUrl(payload: Partial<LeadSubmissionPayload>): string {
  const cleanPhone = BRAND_INFO.hotlinePrimary.replace(/\s/g, '')
  // Zalo.me chuẩn hỗ trợ mở trực tiếp khung chat của nhà hàng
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
  // Nếu khách chỉ điền số hoặc khoảng số (VD: "35", "30-40", "30 - 40") thì tự gắn "khách"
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
  const sanitizedPayload: LeadSubmissionPayload = {
    ...payload,
    guestCountLabel: normalizeGuestCountLabel(payload.guestCountLabel),
  }
  const zaloUrl = buildZaloLeadUrl(sanitizedPayload)

  if (!isLeadWebhookConfigured()) {
    return {
      status: 'not_configured',
      message:
        'Kênh tiếp nhận tự động đang trong quá trình kết nối với hệ thống nhà hàng. Vui lòng bấm nút Chat Zalo bên dưới hoặc gọi trực tiếp Hotline để Sale giữ lịch và báo giá ngay.',
      zaloUrl,
    }
  }

  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), 10000)

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      // Dùng text/plain giúp tương thích Google Apps Script Web App không bị lỗi CORS preflight
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        ...sanitizedPayload,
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
    try {
      const parsed = JSON.parse(text) as { ok?: boolean; error?: string }
      if (parsed.ok === false) {
        throw new Error(parsed.error || 'Webhook rejected payload')
      }
    } catch (parseErr) {
      // Nếu Google Apps Script trả HTML redirect hoặc plain OK vẫn chấp nhận khi HTTP 200
      if (parseErr instanceof Error && parseErr.message !== 'Webhook rejected payload') {
        // ignore non-JSON 200 body
      } else {
        throw parseErr
      }
    }

    return {
      status: 'sent',
      message: `Đã gửi yêu cầu giữ lịch #${payload.leadId} tới bộ phận tư vấn Lưu Gia Palace. Sale sẽ liên hệ qua điện thoại/Zalo trong khung giờ 09h00 – 22h30.`,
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
