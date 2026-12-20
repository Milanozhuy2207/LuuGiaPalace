// Google Analytics 4 (GA4) — Theo dõi 4 sự kiện phễu chuyển đổi cốt lõi của Lưu Gia Palace
// Kích hoạt tự động khi cấu hình biến môi trường VITE_GA4_MEASUREMENT_ID (VD: G-XXXXXXXXXX)

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const GA4_ID = (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined)?.trim() ?? ''
let initialized = false

export function initGA4IfConfigured(): void {
  if (initialized || typeof document === 'undefined') return
  // Nếu thẻ gtag.js chính thức đã được gắn sẵn trong index.html thì dùng luôn, tránh nạp trùng
  if (typeof window.gtag === 'function') {
    initialized = true
    return
  }
  if (!GA4_ID) return
  initialized = true

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args)
  }

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`
  document.head.appendChild(script)

  window.gtag('js', new Date())
  window.gtag('config', GA4_ID, { send_page_view: true })
}

function sendEvent(eventName: string, params: Record<string, string | number>): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params)
  }
}

// Sự kiện 1: Xem chi tiết không gian phòng tiệc
export function trackViewRoomDetail(roomCode: string, roomName: string, floor: number): void {
  sendEvent('view_room_detail', {
    room_code: roomCode,
    room_name: roomName,
    floor,
  })
}

// Sự kiện 2: Chọn mẫu Decor 0đ đính kèm vào form đặt tiệc
export function trackSelectDecorConcept(
  decorCode: string,
  decorTitle: string,
  roomCode: string,
): void {
  sendEvent('select_decor_concept', {
    decor_code: decorCode,
    decor_title: decorTitle,
    room_code: roomCode,
  })
}

// Sự kiện 3: Bấm liên hệ nhanh qua Zalo hoặc gọi Hotline
export function trackClickContactChannel(
  channel: 'zalo' | 'hotline',
  placement: string,
): void {
  sendEvent('click_contact_channel', {
    channel,
    placement,
  })
}

// Sự kiện 4: Gửi thành công yêu cầu giữ lịch đặt tiệc (Conversion chính)
export function trackGenerateLead(opts: {
  leadId: string
  source: string
  eventType: string
  roomCode: string
  guestCountLabel: string
}): void {
  sendEvent('generate_lead', {
    lead_id: opts.leadId,
    form_source: opts.source,
    event_type: opts.eventType,
    room_code: opts.roomCode,
    guest_count: opts.guestCountLabel,
  })
}
