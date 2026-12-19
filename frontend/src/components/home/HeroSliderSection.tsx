import { useEffect, useState, type FormEvent } from 'react'
import { FiAlertCircle, FiChevronDown } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '../../context/useAppStore'
import { HERO_SLIDES } from '../../data/mockData'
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
  normalizeVietnamesePhone,
} from '../../utils/date'
import ConsentCheckbox from '../common/ConsentCheckbox'
import LeadFeedbackBanner from '../common/LeadFeedbackBanner'

export default function HeroSliderSection() {
  const { addInquiry, prefillBooking, pushToast } = useAppStore()
  const navigate = useNavigate()

  const [activeIndex, setActiveIndex] = useState(0)
  const todayIso = getTodayIso()

  // Quick booking bar state (mặc định ngày hôm nay + 7, chặn chọn ngày đã qua)
  const [partyDate, setPartyDate] = useState(() => getDefaultPartyDateIso(7))
  const [partyType, setPartyType] = useState<'be-trai' | 'be-gai'>('be-trai')
  const [guestCount, setGuestCount] = useState('')
  const [phone, setPhone] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [consentAccepted, setConsentAccepted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [submitResult, setSubmitResult] = useState<LeadSubmissionResult | null>(null)
  const [lastSummary, setLastSummary] = useState('')

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [])

  const handleQuickSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError('')
    setSubmitResult(null)
    const eventLabel = partyType === 'be-trai' ? 'Sinh nhật bé trai' : 'Sinh nhật bé gái'

    if (isPastIsoDate(partyDate)) {
      setFormError('Ngày tổ chức không được nhỏ hơn hôm nay. Vui lòng chọn ngày khác.')
      return
    }

    if (!phone.trim()) {
      const normalizedGuests = guestCount.trim() ? normalizeGuestCountLabel(guestCount) : ''
      prefillBooking({
        roomCode: '',
        eventType: partyType,
        note: `Quan tâm tiệc ${eventLabel} ngày ${formatIsoToVn(partyDate)}${normalizedGuests ? `, dự kiến ${normalizedGuests}` : ''}.`,
      })
      navigate('/lien-he')
      return
    }

    if (!isValidVietnamesePhone(phone)) {
      setFormError('Số điện thoại chưa đúng định dạng Việt Nam (10 số, bắt đầu 03/05/07/08/09).')
      return
    }

    if (!consentAccepted) {
      setFormError('Vui lòng đánh dấu đồng ý cho Lưu Gia Palace liên hệ tư vấn trước khi gửi.')
      return
    }

    const cleanPhone = normalizeVietnamesePhone(phone)
    const vnDate = formatIsoToVn(partyDate)
    const numericGuests = estimateGuestCount(guestCount)
    const normalizedGuestLabel = normalizeGuestCountLabel(guestCount)
    const promoNote =
      numericGuests >= 60
        ? 'Đủ ĐK: Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT) + Tặng Chú hề + Free mang rượu'
        : 'Tư vấn gói Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT) + Free mang rượu'

    const payload = {
      leadId: `LGP-${Date.now().toString().slice(-5)}`,
      customerName: `Phụ huynh (${cleanPhone})`,
      phone: cleanPhone,
      eventType: eventLabel,
      guestCountLabel: normalizedGuestLabel,
      roomCode: 'Sale tư vấn',
      roomFloorLabel: 'Theo số lượng khách',
      expectedDate: vnDate,
      timeSlot: '18:00',
      promoNote,
      note: `Đặt nhanh từ thanh Hero: ${eventLabel} ngày ${vnDate}, quy mô ${guestCount.trim() ? normalizedGuestLabel : 'tư vấn thêm'}.`,
      source: 'Thanh đặt nhanh Hero',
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
      setPhone('')
      setGuestCount('')
      setConsentAccepted(false)
      pushToast(`Đã gửi yêu cầu giữ lịch #${payload.leadId} tới Lưu Gia Palace!`, 'success')
    }
  }

  return (
    <section className="relative w-full min-h-[620px] sm:min-h-[660px] lg:min-h-[calc(100vh-77px)] overflow-hidden bg-[#062119] flex flex-col justify-between">
      {/* Cross-fade ảnh không gian tiệc thực tế sáng rõ, tự chạy liên tục */}
      {HERO_SLIDES.map((slide, idx) => (
        <img
          key={slide.id}
          src={slide.image}
          alt={slide.caption}
          fetchPriority={idx === 0 ? 'high' : 'auto'}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ${
            idx === activeIndex ? 'opacity-80 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
        />
      ))}

      {/* Lớp phủ chuyển sắc nhẹ bên phải để hiện rõ ảnh tiệc sáng đẹp trong 3 giây đầu */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#041B13]/92 via-[#06241B]/66 to-[#041B13]/20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#041812]/90 via-transparent to-[#041812]/38 pointer-events-none" />

      {/* Khối nội dung chính phía trên */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 lg:px-10 pt-14 sm:pt-18 lg:pt-20 pb-8">
        <div className="max-w-2xl space-y-5">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-palace-gold">
            35 NGUYỄN ĐỨC CẢNH · LÊ CHÂN · HẢI PHÒNG
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] leading-[1.06] font-medium text-white drop-shadow-sm">
            Tiệc thôi nôi &amp; sinh nhật bé{' '}
            <span className="italic text-palace-gold font-normal">trọn gói</span>
          </h1>

          <p className="text-sm sm:text-base text-stone-100 leading-relaxed max-w-xl">
            Bố mẹ chỉ cần đến dự. Hệ thống 6 Phòng VIP &amp; 4 Hội trường (từ 1 bàn đến trên 50
            khách), decor in tên bé, chú hề hoạt náo và hải sản Hải Phòng lên bàn nóng hổi.
          </p>

          {/* 3 viên ưu đãi viền vàng mảnh */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="px-3.5 py-1.5 rounded-full bg-[#062119]/75 backdrop-blur-xs border border-palace-gold/45 text-xs font-medium text-palace-gold">
              Decor tặng từ bill 6tr (chưa gồm VAT)
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-[#062119]/75 backdrop-blur-xs border border-palace-gold/45 text-xs font-medium text-palace-gold">
              Tặng chú hề · tiệc từ 6 bàn
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-[#062119]/75 backdrop-blur-xs border border-palace-gold/45 text-xs font-medium text-palace-gold">
              Free mang rượu
            </span>
          </div>

          {/* 2 nút CTA chính */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <a
              href="#dat-ban-cho-be"
              className="px-6 py-3.5 rounded-full bg-palace-gold hover:bg-[#e1bd48] text-palace-dark text-xs sm:text-sm font-bold shadow-lg transition-colors"
            >
              Nhận báo giá nhanh
            </a>
            <Link
              to="/he-thong-phong"
              className="px-6 py-3.5 rounded-full bg-[#062119]/65 hover:bg-[#062119]/90 backdrop-blur-xs border border-white/30 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              Xem phòng &amp; mẫu decor
            </Link>
          </div>
        </div>
      </div>

      {/* Thanh giữ ngày & nhận báo giá nhanh màu trắng nổi đáy Hero */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-6 lg:px-10 pb-8 sm:pb-10">
        <form
          noValidate
          onSubmit={handleQuickSubmit}
          className="rounded-2xl bg-white p-4 sm:p-5 shadow-2xl border border-palace-gold/30 space-y-3"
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
            <div className="lg:col-span-2 space-y-1">
              <label
                htmlFor="hero-party-date"
                className="block text-[10.5px] font-bold tracking-wider uppercase text-stone-400"
              >
                Ngày tiệc
              </label>
              <input
                id="hero-party-date"
                type="date"
                min={todayIso}
                value={partyDate}
                onChange={(e) => setPartyDate(e.target.value)}
                className="w-full min-w-0 max-w-full h-11 px-3 rounded-xl bg-stone-50 border border-stone-200 text-base sm:text-sm text-stone-800 font-medium focus:outline-none focus:border-palace-emerald"
              />
            </div>

            <div className="lg:col-span-3 space-y-1">
              <label
                htmlFor="hero-party-type"
                className="block text-[10.5px] font-bold tracking-wider uppercase text-stone-400"
              >
                Loại tiệc
              </label>
              <div className="relative">
                <select
                  id="hero-party-type"
                  value={partyType}
                  onChange={(e) => setPartyType(e.target.value as 'be-trai' | 'be-gai')}
                  className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-stone-50 border border-stone-200 text-base sm:text-sm leading-[42px] text-stone-800 font-medium appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                >
                  <option value="be-trai">Sinh nhật bé trai</option>
                  <option value="be-gai">Sinh nhật bé gái</option>
                </select>
                <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="lg:col-span-2 space-y-1">
              <label
                htmlFor="hero-guests"
                className="block text-[10.5px] font-bold tracking-wider uppercase text-stone-400"
              >
                Số lượng khách
              </label>
              <input
                id="hero-guests"
                type="text"
                inputMode="numeric"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder="Ví dụ: 40 khách"
                className="w-full h-11 px-3.5 rounded-xl bg-stone-50 border border-stone-200 text-base sm:text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
              />
            </div>

            <div className="lg:col-span-2 space-y-1">
              <label
                htmlFor="hero-phone"
                className="block text-[10.5px] font-bold tracking-wider uppercase text-stone-400"
              >
                Số điện thoại / Zalo
              </label>
              <input
                id="hero-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09xx xxx xxx"
                className="w-full h-11 px-3.5 rounded-xl bg-stone-50 border border-stone-200 text-base sm:text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
              />
            </div>

            {/* Trên mobile (< lg) hiện ô đồng ý & cảnh báo lỗi NGAY TRÊN nút gửi để khách thấy rõ trước khi bấm */}
            <div className="sm:col-span-2 lg:hidden pt-1 space-y-2.5">
              <ConsentCheckbox
                id="hero-consent-mobile"
                checked={consentAccepted}
                onChange={setConsentAccepted}
              />
              {formError && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                  <FiAlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 px-5 rounded-xl bg-palace-green hover:bg-palace-emerald disabled:opacity-60 text-palace-gold hover:text-white text-xs sm:text-[13px] font-bold tracking-wide uppercase transition-colors cursor-pointer shadow-md"
              >
                {isSubmitting ? 'Đang gửi yêu cầu...' : 'Giữ ngày & nhận báo giá'}
              </button>
            </div>
          </div>

          <div className="hidden lg:block">
            <ConsentCheckbox
              id="hero-consent"
              checked={consentAccepted}
              onChange={setConsentAccepted}
            />
          </div>

          {formError && (
            <div className="hidden lg:flex p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 items-center gap-2">
              <FiAlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <LeadFeedbackBanner result={submitResult} summaryText={lastSummary} />
        </form>
      </div>
    </section>
  )
}
