import { useMemo, useState, type FormEvent } from 'react'
import {
  FiAlertCircle,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiGift,
  FiMapPin,
  FiPhoneCall,
} from 'react-icons/fi'
import { useAppStore } from '../../context/useAppStore'
import { BRAND_INFO, TIME_SLOTS } from '../../data/mockData'
import {
  buildZaloSummaryText,
  estimateGuestCount,
  normalizeGuestCountLabel,
  submitLeadToServer,
  type LeadSubmissionResult,
} from '../../services/leadService'
import { isValidVietnamesePhone } from '../../utils/date'
import ConsentCheckbox from '../common/ConsentCheckbox'
import LeadFeedbackBanner from '../common/LeadFeedbackBanner'

const EVENT_TYPE_LABELS: Record<string, string> = {
  'be-trai': 'Sinh nhật bé trai',
  'be-gai': 'Sinh nhật bé gái',
  'thoi-noi': 'Tiệc thôi nôi bé',
  vip: 'Tiệc sinh nhật Phòng VIP',
  'hoi-nghi': 'Tiệc công ty / Hội nghị & Gala',
}

function buildCalendarCells(year: number, monthIndex: number): (number | null)[] {
  const firstDay = new Date(year, monthIndex, 1).getDay() // 0=CN..6=T7
  const mondayOffset = (firstDay + 6) % 7 // 0=T2..6=CN
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const cells: (number | null)[] = Array.from({ length: mondayOffset }, () => null)
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push(d)
  }
  return cells
}

function getDefaultCalendarDate(daysAhead = 7) {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + daysAhead)
  return { year: d.getFullYear(), month: d.getMonth(), day: d.getDate() }
}

function isCalendarDayPast(year: number, month: number, day: number): boolean {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const target = new Date(year, month, day)
  target.setHours(0, 0, 0, 0)
  return target < today
}

export default function BookingContactSection() {
  const {
    rooms,
    decorGallery,
    addInquiry,
    pushToast,
    bookingNote,
    setBookingNote,
    bookingRoomCode,
    setBookingRoomCode,
    bookingEventType,
    setBookingEventType,
  } = useAppStore()

  const defaultDate = useMemo(() => getDefaultCalendarDate(7), [])
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [guestCount, setGuestCount] = useState('')
  const [selectedDecorCode, setSelectedDecorCode] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [viewYear, setViewYear] = useState(defaultDate.year)
  const [viewMonth, setViewMonth] = useState(defaultDate.month)
  const [selectedDate, setSelectedDate] = useState(defaultDate)
  const [selectedSlot, setSelectedSlot] = useState('18:00')
  const [consentAccepted, setConsentAccepted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [submitResult, setSubmitResult] = useState<LeadSubmissionResult | null>(null)
  const [lastSummary, setLastSummary] = useState('')

  const calendarCells = useMemo(
    () => buildCalendarCells(viewYear, viewMonth),
    [viewYear, viewMonth],
  )

  const estimatedGuests = useMemo(() => estimateGuestCount(guestCount), [guestCount])
  const qualifiesClown = estimatedGuests >= 60

  const formattedSelectedDate = `${String(selectedDate.day).padStart(2, '0')}/${String(
    selectedDate.month + 1,
  ).padStart(2, '0')}/${selectedDate.year}`

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11)
      setViewYear((y) => y - 1)
    } else {
      setViewMonth((m) => m - 1)
    }
  }

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0)
      setViewYear((y) => y + 1)
    } else {
      setViewMonth((m) => m + 1)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError('')
    setSubmitResult(null)

    if (!customerName.trim()) {
      setFormError('Vui lòng nhập họ và tên để Sale xưng hô thuận tiện.')
      return
    }
    if (!isValidVietnamesePhone(phone)) {
      setFormError('Số điện thoại chưa đúng định dạng Việt Nam (10 số, bắt đầu bằng 03/05/07/08/09).')
      return
    }
    if (isCalendarDayPast(selectedDate.year, selectedDate.month, selectedDate.day)) {
      setFormError('Ngày tổ chức không được nhỏ hơn hôm nay. Vui lòng chọn ngày khác.')
      return
    }
    if (!consentAccepted) {
      setFormError('Vui lòng đánh dấu đồng ý cho Lưu Gia Palace liên hệ tư vấn trước khi gửi.')
      return
    }

    const pickedRoom = rooms.find((r) => r.code === bookingRoomCode)
    const pickedDecor = decorGallery.find((d) => d.code === selectedDecorCode)
    const decorSuffix = pickedDecor
      ? ` Mẫu Decor đã chọn: [${pickedDecor.code}] ${pickedDecor.title} (${pickedDecor.badgeText}).`
      : ''
    const normalizedGuestLabel = normalizeGuestCountLabel(
      guestCount,
      pickedRoom?.capacityLabel ?? 'Chưa rõ số lượng khách',
    )
    const promoNote = qualifiesClown
      ? 'Đủ ĐK: Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT) + Tặng Chú hề'
      : 'Tư vấn gói Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT)'

    const payload = {
      leadId: `LGP-${Date.now().toString().slice(-5)}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      eventType: EVENT_TYPE_LABELS[bookingEventType] ?? 'Tổ chức sự kiện',
      guestCountLabel: normalizedGuestLabel,
      roomCode: pickedRoom?.code ?? (bookingRoomCode || 'HTL'),
      roomFloorLabel: pickedRoom ? `Tầng ${pickedRoom.floor}` : 'Tầng 5',
      expectedDate: formattedSelectedDate,
      timeSlot: selectedSlot,
      promoNote,
      note:
        (bookingNote.trim() ||
          `Khách hẹn ${formattedSelectedDate} lúc ${selectedSlot} từ trang Đặt lịch.`) + decorSuffix,
      source: 'Website Đặt lịch',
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
      setCustomerName('')
      setPhone('')
      setGuestCount('')
      setSelectedDecorCode('')
      setBookingNote('')
      setConsentAccepted(false)
      pushToast(`Đã gửi yêu cầu tư vấn #${payload.leadId} tới Lưu Gia Palace!`, 'success')
    }
  }

  return (
    <section id="lien-he" className="py-20 lg:py-24 bg-editorial-cream">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* CỘT TRÁI (7 cột): Form đặt lịch tư vấn */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-palace-emerald">
              [ RESERVATION ]
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
              Đặt lịch xem phòng &amp; Nhận báo giá ưu đãi
            </h2>
            <p className="mt-1.5 text-sm text-stone-600">
              Để lại thông tin để Sale Lưu Gia kiểm tra phòng trống, gửi mẫu Decor &amp; báo giá
              thực đơn chi tiết qua Zalo.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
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
            {/* Hàng 1: Họ tên + Số điện thoại */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Họ và tên anh/chị *"
                className="w-full h-12 px-4 rounded-lg bg-white border border-stone-200 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Số điện thoại Zalo liên hệ *"
                className="w-full h-12 px-4 rounded-lg bg-white border border-stone-200 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
              />
            </div>

            {/* Hàng 2: Loại tiệc + Số lượng khách */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <select
                  value={bookingEventType}
                  onChange={(e) => setBookingEventType(e.target.value)}
                  className="w-full h-12 pl-4 pr-10 rounded-lg bg-white border border-stone-200 text-sm leading-[46px] text-stone-800 appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                >
                  <option value="be-trai">Sinh nhật bé trai</option>
                  <option value="be-gai">Sinh nhật bé gái</option>
                  <option value="thoi-noi">Tiệc thôi nôi bé (1 tuổi)</option>
                  <option value="vip">Tiệc sinh nhật gia đình Phòng VIP</option>
                  <option value="hoi-nghi">Tiệc công ty / Hội nghị &amp; Gala</option>
                </select>
                <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>

              <input
                type="text"
                inputMode="numeric"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder="Số lượng khách dự kiến (VD: 40 khách)"
                className="w-full h-12 px-4 rounded-lg bg-white border border-stone-200 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
              />
            </div>

            {/* Hàng 3: Hạng phòng quan tâm + Mẫu Decor 0đ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <select
                  value={bookingRoomCode}
                  onChange={(e) => setBookingRoomCode(e.target.value)}
                  className="w-full h-12 pl-4 pr-10 rounded-lg bg-white border border-stone-200 text-sm leading-[46px] text-stone-800 appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                >
                  <option value="">-- Chọn Phòng / Hội trường --</option>
                  {rooms.map((room) => (
                    <option key={room.id} value={room.code}>
                      Tầng {room.floor} — {room.name} · {room.capacityLabel}
                    </option>
                  ))}
                </select>
                <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>

              <div className="relative">
                <select
                  value={selectedDecorCode}
                  onChange={(e) => setSelectedDecorCode(e.target.value)}
                  className="w-full h-12 pl-4 pr-10 rounded-lg bg-white border border-stone-200 text-sm leading-[46px] text-stone-800 appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                >
                  <option value="">-- Chọn mẫu Decor 0đ (tùy chọn) --</option>
                  {decorGallery.map((dc) => (
                    <option key={dc.id} value={dc.code}>
                      [{dc.code}] {dc.title} ({dc.badgeText})
                    </option>
                  ))}
                </select>
                <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Hàng 4: Lịch chọn ngày động (Trái) + Lưới khung giờ (Phải) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="rounded-xl bg-[#0E221B] text-white p-4 shadow-md border border-palace-gold/25">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    aria-label="Tháng trước"
                    className="p-1.5 rounded-lg hover:bg-white/10 text-palace-gold cursor-pointer"
                  >
                    <FiChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-semibold text-palace-gold">
                    Tháng {viewMonth + 1} · {viewYear}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    aria-label="Tháng sau"
                    className="p-1.5 rounded-lg hover:bg-white/10 text-palace-gold cursor-pointer"
                  >
                    <FiChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-palace-gold/80">
                  {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>

                <div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs">
                  {calendarCells.map((day, idx) => {
                    if (day === null) return <span key={`empty-${idx}`} />
                    const isPast = isCalendarDayPast(viewYear, viewMonth, day)
                    const isSelected =
                      selectedDate.year === viewYear &&
                      selectedDate.month === viewMonth &&
                      selectedDate.day === day
                    return (
                      <button
                        key={`${viewYear}-${viewMonth}-${day}`}
                        type="button"
                        disabled={isPast}
                        onClick={() => setSelectedDate({ year: viewYear, month: viewMonth, day })}
                        className={`h-8 rounded-md transition-colors ${
                          isPast
                            ? 'text-stone-600/50 cursor-not-allowed line-through'
                            : isSelected
                              ? 'bg-palace-emerald text-white font-semibold shadow-xs ring-1 ring-palace-gold/60 cursor-pointer'
                              : 'text-stone-200 hover:bg-white/10 cursor-pointer'
                        }`}
                      >
                        {day}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-600">
                    Khung giờ đón khách:
                  </p>
                  <span className="text-xs font-semibold text-palace-emerald">
                    {formattedSelectedDate} · {selectedSlot}
                  </span>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = slot === selectedSlot
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-palace-emerald text-white border-palace-emerald shadow-xs'
                            : 'bg-white text-stone-700 border-stone-200 hover:border-palace-emerald'
                        }`}
                      >
                        {slot}
                      </button>
                    )
                  })}
                </div>

                {/* Hộp tính quyền lợi ưu đãi tự động */}
                <div
                  className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2 transition-colors ${
                    qualifiesClown
                      ? 'bg-amber-50/95 border-palace-gold/70 text-amber-950'
                      : 'bg-white border-stone-200 text-stone-700'
                  }`}
                >
                  <FiGift className="w-4 h-4 text-palace-emerald shrink-0 mt-0.5" />
                  {qualifiesClown ? (
                    <span>
                      <strong>Quyền lợi dự kiến ({normalizeGuestCountLabel(guestCount)}):</strong> Đủ điều kiện nhận{' '}
                      <strong>Gói Decor 0 Đồng</strong> (bill từ 6tr trở lên chưa bao gồm thuế VAT)
                      + <strong>Tặng Chú hề hoạt náo</strong>!
                    </span>
                  ) : (
                    <span>
                      <strong>Gợi ý ưu đãi:</strong> Decor tặng từ bill{' '}
                      <strong>6.000.000đ trở lên (chưa bao gồm thuế VAT)</strong> (tiệc từ 60 khách
                      tặng thêm Chú hề).
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Ghi chú yêu cầu tự nguyện (nhắc không nhập thông tin sức khỏe nhạy cảm) */}
            <div className="space-y-1">
              <textarea
                rows={3}
                value={bookingNote}
                onChange={(e) => setBookingNote(e.target.value)}
                placeholder="Ghi chú thêm (mẫu decor quan tâm, lưu ý sắp xếp phòng — không bắt buộc)"
                className="w-full p-4 rounded-lg bg-white border border-stone-200 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
              />
              <p className="text-[11px] text-stone-500">
                Tên bé là thông tin không bắt buộc; quý khách vui lòng không ghi thông tin sức khỏe
                chi tiết vào ô ghi chú.
              </p>
            </div>

            <ConsentCheckbox
              id="contact-consent"
              checked={consentAccepted}
              onChange={setConsentAccepted}
            />

            {/* Báo lỗi validate */}
            {formError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
                <FiAlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            {/* Trạng thái gửi yêu cầu thật / fallback Zalo rõ ràng */}
            <LeadFeedbackBanner result={submitResult} summaryText={lastSummary} />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-lg bg-palace-coral hover:bg-[#d65342] disabled:opacity-60 text-white font-semibold text-sm tracking-wide shadow-md transition-colors cursor-pointer"
            >
              {isSubmitting ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu nhận tư vấn & giữ ưu đãi'}
            </button>

            <p className="text-xs text-stone-500">
              Bộ phận tư vấn Lưu Gia Palace tiếp nhận và phản hồi trong khung giờ 09h00 – 22h30 hằng
              ngày.
            </p>
          </form>
        </div>

        {/* CỘT PHẢI (5 cột): Thẻ Liên hệ nền tối + Bản đồ */}
        <div className="relative z-0 isolate lg:col-span-5 rounded-2xl bg-palace-dark text-white p-7 sm:p-9 border border-palace-gold/30 shadow-xl space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-palace-emerald">
              [ CONTACT ]
            </p>
            <h3 className="font-serif text-3xl sm:text-[36px] font-medium text-white">
              Liên hệ ngay
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Đội ngũ tư vấn tiệc Lưu Gia Palace luôn sẵn sàng gửi hình ảnh thực tế từng phòng
              trống tại <strong>Tầng 1 &amp; Tầng 5 – 7</strong>, bộ mẫu Decor mới nhất và thực đơn
              tối ưu ngân sách của gia đình &amp; doanh nghiệp.
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="flex items-center gap-2.5 text-palace-gold font-semibold">
              <FiPhoneCall className="w-4 h-4 shrink-0" />
              <span>
                {BRAND_INFO.hotlinePrimary} – {BRAND_INFO.hotlineSecondary}
              </span>
            </p>
            <p className="flex items-start gap-2.5 text-stone-200">
              <FiMapPin className="w-4 h-4 text-palace-gold shrink-0 mt-1" />
              <span>{BRAND_INFO.address}</span>
            </p>
          </div>

          <div className="pt-2 border-t border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-serif text-2xl font-medium text-white">Vị trí Lưu Gia Palace</h4>
              <a
                href={BRAND_INFO.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-palace-gold hover:underline"
              >
                <span>Mở Google Maps</span>
                <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="relative z-0 isolate rounded-xl overflow-hidden border border-white/15 bg-palace-green/60 h-[230px]">
              <iframe
                title="Bản đồ Lưu Gia Palace 35 Nguyễn Đức Cảnh Hải Phòng"
                src="https://www.google.com/maps?q=35+Nguy%E1%BB%85n+%C4%90%E1%BB%A9c+C%E1%BA%A3nh,+L%C3%AA+Ch%C3%A2n,+H%E1%BA%A3i+Ph%C3%B2ng&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
