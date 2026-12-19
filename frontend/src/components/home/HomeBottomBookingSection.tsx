import { useState, type FormEvent } from 'react'
import { FiAlertCircle, FiChevronDown, FiExternalLink } from 'react-icons/fi'
import { useAppStore } from '../../context/useAppStore'
import { BRAND_INFO } from '../../data/mockData'
import {
  buildZaloSummaryText,
  estimateGuestCount,
  normalizeGuestCountLabel,
  submitLeadToServer,
  type LeadSubmissionResult,
} from '../../services/leadService'
import {
  formatIsoToVn,
  getDefaultPartyDateIso,
  getTodayIso,
  isPastIsoDate,
  isValidVietnamesePhone,
} from '../../utils/date'
import ConsentCheckbox from '../common/ConsentCheckbox'
import LeadFeedbackBanner from '../common/LeadFeedbackBanner'

const SHIFT_SLOTS = [
  'Trưa (11h00)',
  'Trưa (11h30)',
  'Chiều (17h30)',
  'Tối (18h00)',
  'Tối (18h30)',
]

export default function HomeBottomBookingSection() {
  const { rooms, addInquiry, pushToast, bookingNote, setBookingNote } = useAppStore()
  const todayIso = getTodayIso()

  const [parentName, setParentName] = useState('')
  const [phone, setPhone] = useState('')
  const [dateIso, setDateIso] = useState(() => getDefaultPartyDateIso(7))
  const [timeShift, setTimeShift] = useState(SHIFT_SLOTS[0])
  const [partyCategory, setPartyCategory] = useState<'be-trai' | 'be-gai'>('be-trai')
  const [guestCount, setGuestCount] = useState('')
  const [selectedRoomCode, setSelectedRoomCode] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [consentAccepted, setConsentAccepted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [submitResult, setSubmitResult] = useState<LeadSubmissionResult | null>(null)
  const [lastSummary, setLastSummary] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError('')
    setSubmitResult(null)

    if (!parentName.trim()) {
      setFormError('Vui lòng nhập họ và tên bố/mẹ để Sale liên hệ tư vấn.')
      return
    }
    if (!isValidVietnamesePhone(phone)) {
      setFormError('Số điện thoại chưa đúng định dạng Việt Nam (10 số, bắt đầu 03/05/07/08/09).')
      return
    }
    if (isPastIsoDate(dateIso)) {
      setFormError('Ngày tổ chức không được nhỏ hơn hôm nay. Vui lòng chọn ngày khác.')
      return
    }
    if (!consentAccepted) {
      setFormError('Vui lòng đánh dấu đồng ý cho Lưu Gia Palace liên hệ tư vấn trước khi gửi.')
      return
    }

    const numericGuests = estimateGuestCount(guestCount)
    const normalizedGuestLabel = normalizeGuestCountLabel(guestCount)
    const pickedRoom = rooms.find((r) => r.code === selectedRoomCode)
    const roomCode = pickedRoom?.code ?? (numericGuests > 50 ? 'HTL' : numericGuests > 20 ? 'HTN' : 'V3')
    const roomFloorLabel = pickedRoom ? `Tầng ${pickedRoom.floor}` : numericGuests > 20 ? 'Tầng 5' : 'Tầng 1'
    const eventLabel = partyCategory === 'be-trai' ? 'Sinh nhật bé trai' : 'Sinh nhật bé gái'
    const vnDate = formatIsoToVn(dateIso)
    const promoNote =
      numericGuests >= 60
        ? 'Đủ ĐK: Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT) + Tặng Chú hề + Free mang rượu'
        : 'Tư vấn gói Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT) + Free mang rượu'

    const payload = {
      leadId: `LGP-${Date.now().toString().slice(-5)}`,
      customerName: parentName.trim(),
      phone: phone.trim(),
      eventType: eventLabel,
      guestCountLabel: normalizedGuestLabel,
      roomCode,
      roomFloorLabel,
      expectedDate: vnDate,
      timeSlot: timeShift,
      promoNote,
      note:
        bookingNote.trim() ||
        `Đặt tiệc ${eventLabel} ngày ${vnDate} (${timeShift}) — ${normalizedGuestLabel}${pickedRoom ? ` · Phòng ${pickedRoom.name}` : ''}.`,
      source: 'Form Đặt tiệc cho bé (Trang chủ)',
      consentAccepted: true,
      honeypot,
    }

    setLastSummary(buildZaloSummaryText(payload))
    setIsSubmitting(true)
    const result = await submitLeadToServer(payload)
    setIsSubmitting(false)
    setSubmitResult(result)

    if (result.status === 'sent') {
      addInquiry({
        customerName: payload.customerName,
        phone: payload.phone,
        eventType: payload.eventType,
        guestCountLabel: payload.guestCountLabel,
        roomCode: payload.roomCode,
        roomFloorLabel: payload.roomFloorLabel,
        expectedDate: payload.expectedDate,
        timeSlot: payload.timeSlot,
        promoNote: payload.promoNote,
        initialNote: payload.note,
        source: payload.source,
      })
      setParentName('')
      setPhone('')
      setGuestCount('')
      setSelectedRoomCode('')
      setBookingNote('')
      setConsentAccepted(false)
      pushToast(`Đã gửi yêu cầu giữ lịch #${payload.leadId} tới Lưu Gia Palace!`, 'success')
    }
  }

  return (
    <section
      id="dat-ban-cho-be"
      className="py-18 lg:py-24 bg-[#051B14] text-white border-t border-palace-gold/20"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* CỘT TRÁI (7 cột): Form trắng Đặt bàn tiệc cho bé */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold tracking-[0.24em] uppercase text-palace-gold">
              GIỮ NGÀY &amp; ƯU ĐÃI DECOR 0Đ
            </p>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-medium text-white">
              Đặt bàn tiệc cho bé
            </h2>
            <p className="text-xs sm:text-sm text-stone-300">
              Chỉ cần tên và số điện thoại. Bộ phận tư vấn Lưu Gia Palace sẽ liên hệ trong khung giờ
              09h00 – 22h30.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white p-6 sm:p-8 text-stone-900 shadow-2xl space-y-4"
          >
            <input
              type="text"
              name="company_website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            {/* Hàng 1: Họ tên bố/mẹ + SĐT Zalo */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="bottom-parent-name" className="block text-xs font-semibold text-stone-700">
                  Họ và tên bố/mẹ *
                </label>
                <input
                  id="bottom-parent-name"
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="w-full h-11 px-3.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="bottom-phone" className="block text-xs font-semibold text-stone-700">
                  Số điện thoại / Zalo *
                </label>
                <input
                  id="bottom-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09xx xxx xxx"
                  className="w-full h-11 px-3.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
                />
              </div>
            </div>

            {/* Hàng 2: Ngày tổ chức + Khung giờ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="bottom-date" className="block text-xs font-semibold text-stone-700">
                  Ngày tổ chức
                </label>
                <input
                  id="bottom-date"
                  type="date"
                  min={todayIso}
                  value={dateIso}
                  onChange={(e) => setDateIso(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-stone-200 text-sm text-stone-700 focus:outline-none focus:border-palace-emerald"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="bottom-shift" className="block text-xs font-semibold text-stone-700">
                  Khung giờ
                </label>
                <div className="relative">
                  <select
                    id="bottom-shift"
                    value={timeShift}
                    onChange={(e) => setTimeShift(e.target.value)}
                    className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-white border border-stone-200 text-sm leading-[42px] text-stone-700 appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                  >
                    {SHIFT_SLOTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Hàng 3: Loại tiệc (Sinh nhật bé trai / Sinh nhật bé gái) + Số lượng khách */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-stone-700">Loại tiệc</span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPartyCategory('be-trai')}
                    className={`h-11 px-3 rounded-xl text-xs sm:text-[13px] font-semibold border transition-all cursor-pointer ${
                      partyCategory === 'be-trai'
                        ? 'bg-palace-green text-white border-palace-green shadow-xs'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-palace-emerald'
                    }`}
                  >
                    Sinh nhật bé trai
                  </button>
                  <button
                    type="button"
                    onClick={() => setPartyCategory('be-gai')}
                    className={`h-11 px-3 rounded-xl text-xs sm:text-[13px] font-semibold border transition-all cursor-pointer ${
                      partyCategory === 'be-gai'
                        ? 'bg-palace-green text-white border-palace-green shadow-xs'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-palace-emerald'
                    }`}
                  >
                    Sinh nhật bé gái
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="bottom-guests" className="block text-xs font-semibold text-stone-700">
                  Số lượng khách dự kiến
                </label>
                <input
                  id="bottom-guests"
                  type="text"
                  inputMode="numeric"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  placeholder="Ví dụ: 35 khách"
                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-stone-200 text-xs sm:text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
                />
              </div>
            </div>

            {/* Hàng 4: Không gian phòng tiệc quan tâm (tùy chọn) */}
            <div className="space-y-1.5">
              <label htmlFor="bottom-room" className="block text-xs font-semibold text-stone-700">
                Phòng / Hội trường quan tâm (không bắt buộc)
              </label>
              <div className="relative">
                <select
                  id="bottom-room"
                  value={selectedRoomCode}
                  onChange={(e) => setSelectedRoomCode(e.target.value)}
                  className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-white border border-stone-200 text-xs sm:text-sm leading-[42px] text-stone-700 appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                >
                  <option value="">Tự động gợi ý phòng phù hợp theo số lượng khách</option>
                  {rooms.map((room) => (
                    <option key={room.id} value={room.code}>
                      Tầng {room.floor} — {room.name} ({room.capacityLabel})
                    </option>
                  ))}
                </select>
                <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Hàng 5: Ghi chú tự nguyện (không ghi thông tin sức khỏe nhạy cảm; tên bé tùy chọn) */}
            <div className="space-y-1.5">
              <label htmlFor="bottom-note" className="block text-xs font-semibold text-stone-700">
                Ghi chú thêm (mẫu decor, lưu ý sắp xếp — không bắt buộc)
              </label>
              <input
                id="bottom-note"
                type="text"
                value={bookingNote}
                onChange={(e) => setBookingNote(e.target.value)}
                placeholder="VD: Thích tông hồng hoặc xanh, cần tư vấn phòng Tầng 1..."
                className="w-full h-11 px-3.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
              <p className="text-[11px] text-stone-400">
                Tên bé là tùy chọn; quý khách vui lòng không ghi thông tin sức khỏe chi tiết tại ô
                này.
              </p>
            </div>

            <ConsentCheckbox
              id="bottom-consent"
              checked={consentAccepted}
              onChange={setConsentAccepted}
            />

            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                <FiAlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <LeadFeedbackBanner result={submitResult} summaryText={lastSummary} />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-full bg-palace-green hover:bg-palace-emerald disabled:opacity-60 text-palace-gold hover:text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors shadow-lg cursor-pointer"
            >
              {isSubmitting ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu & nhận tư vấn'}
            </button>
          </form>
        </div>

        {/* CỘT PHẢI (5 cột): Google Maps + Hộp Liên hệ kèm nút Chỉ đường & Chat Zalo */}
        <div className="lg:col-span-5 space-y-5 lg:pt-2">
          <div className="relative z-0 isolate rounded-2xl overflow-hidden border border-white/15 bg-palace-green/40 h-[250px] shadow-xl">
            <iframe
              title="Bản đồ Google Maps - 35 Nguyễn Đức Cảnh, Hải Phòng"
              src="https://www.google.com/maps?q=35+Nguy%E1%BB%85n+%C4%90%E1%BB%A9c+C%E1%BA%A3nh,+L%C3%AA+Ch%C3%A2n,+H%E1%BA%A3i+Ph%C3%B2ng&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-6 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-palace-gold">Địa chỉ</p>
              <p className="text-sm text-stone-200 leading-relaxed">{BRAND_INFO.address}</p>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-palace-gold">Hotline đặt tiệc</p>
              <p className="text-lg font-bold text-white tracking-wide">
                <a
                  href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
                  className="hover:text-palace-gold transition-colors"
                >
                  {BRAND_INFO.hotlinePrimary}
                </a>{' '}
                ·{' '}
                <a
                  href={`tel:${BRAND_INFO.hotlineSecondary.replace(/\s/g, '')}`}
                  className="hover:text-palace-gold transition-colors"
                >
                  {BRAND_INFO.hotlineSecondary}
                </a>
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-palace-gold">Giờ mở cửa</p>
              <p className="text-sm text-stone-200">{BRAND_INFO.openHours}</p>
            </div>

            <div className="pt-2 grid grid-cols-2 gap-3">
              <a
                href={BRAND_INFO.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 px-4 rounded-full border border-white/25 hover:border-palace-gold text-white hover:text-palace-gold text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Chỉ đường</span>
                <FiExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={`https://zalo.me/${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 px-4 rounded-full bg-[#0B66FF] hover:bg-[#0953D4] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-colors shadow-md"
              >
                Chat Zalo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
