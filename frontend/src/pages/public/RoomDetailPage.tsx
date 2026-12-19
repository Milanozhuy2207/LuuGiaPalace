import { useEffect, useState, type FormEvent } from 'react'
import {
  FiAlertCircle,
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiGift,
  FiLayers,
  FiPhoneCall,
  FiUsers,
  FiX,
  FiZoomIn,
} from 'react-icons/fi'
import { Link, useParams } from 'react-router-dom'
import ConsentCheckbox from '../../components/common/ConsentCheckbox'
import LeadFeedbackBanner from '../../components/common/LeadFeedbackBanner'
import RoomSpecCard from '../../components/rooms/RoomSpecCard'
import { useAppStore } from '../../context/useAppStore'
import {
  BRAND_INFO,
  TIME_SLOTS,
  type DecorConcept,
  type RoomFloor,
  type RoomItem,
} from '../../data/mockData'
import {
  buildZaloSummaryText,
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
import { trackSelectDecorConcept, trackViewRoomDetail } from '../../utils/analytics'

type DecorFilterKey = 'all' | 'girl' | 'boy' | 'birthday'

const DECOR_FILTER_TABS: { id: DecorFilterKey; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'girl', label: 'Bé gái' },
  { id: 'boy', label: 'Bé trai' },
  { id: 'birthday', label: 'Sinh nhật' },
]

const FLOOR_FILTER_TABS: { id: 'all' | RoomFloor; label: string }[] = [
  { id: 'all', label: 'Tất cả phòng khác' },
  { id: 1, label: 'Tầng 1 (VIP)' },
  { id: 5, label: 'Tầng 5 (Hội trường)' },
  { id: 6, label: 'Tầng 6 (VIP)' },
  { id: 7, label: 'Tầng 7 (Hội trường)' },
]

export default function RoomDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { rooms } = useAppStore()
  const room = rooms.find((r) => r.slug === slug) ?? rooms[3] ?? rooms[0]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    trackViewRoomDetail(room.code, room.name, room.floor)
  }, [slug, room.code, room.name, room.floor])

  return <RoomDetailView key={room.id} room={room} />
}

function RoomDetailView({ room }: { room: RoomItem }) {
  const { rooms, decorGallery, addInquiry, pushToast } = useAppStore()
  const galleryImages = [room.coverImage, ...room.gallery]
    .filter((img, idx, arr) => arr.indexOf(img) === idx)
    .slice(0, 3)

  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [selectedDirectoryFloor, setSelectedDirectoryFloor] = useState<'all' | RoomFloor>('all')
  const [decorFilter, setDecorFilter] = useState<DecorFilterKey>('all')
  const [showAllDecor, setShowAllDecor] = useState(false)
  const [selectedDecor, setSelectedDecor] = useState<DecorConcept | null>(null)
  const [decorLightboxItem, setDecorLightboxItem] = useState<DecorConcept | null>(null)

  const filteredDecor = decorGallery.filter((item) =>
    decorFilter === 'all' ? true : item.categoryKey === decorFilter,
  )
  const visibleDecor = showAllDecor ? filteredDecor : filteredDecor.slice(0, 6)
  const remainingDecorCount = Math.max(0, filteredDecor.length - visibleDecor.length)

  const otherRooms = rooms.filter((r) => r.id !== room.id)
  const comparedRooms =
    selectedDirectoryFloor === 'all'
      ? otherRooms.slice(0, 4)
      : otherRooms.filter((r) => r.floor === selectedDirectoryFloor)

  // Quick inquiry form state (mặc định ngày hôm nay + 7, chặn chọn ngày đã qua)
  const todayIso = getTodayIso()
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [eventTypeChoice, setEventTypeChoice] = useState(
    room.category === 'vip' ? 'Đặt Phòng VIP gia đình / Sinh nhật' : 'Sinh nhật bé trai',
  )
  const [guestCount, setGuestCount] = useState('')
  const [extraNote, setExtraNote] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [dateIso, setDateIso] = useState(() => getDefaultPartyDateIso(7))
  const [timeSlot, setTimeSlot] = useState('18:00')
  const [consentAccepted, setConsentAccepted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [submitResult, setSubmitResult] = useState<LeadSubmissionResult | null>(null)
  const [lastSummary, setLastSummary] = useState('')
  const [hideBottomCta, setHideBottomCta] = useState(false)

  // Ẩn thanh CTA cố định đáy trên Mobile khi khách đã cuộn tới form đặt phòng để không bao giờ che nút gửi
  useEffect(() => {
    const formAside = document.getElementById('dat-tu-van-phong')
    if (!formAside || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        setHideBottomCta(entries.some((entry) => entry.isIntersecting))
      },
      { threshold: 0.12 },
    )
    observer.observe(formAside)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isLightboxOpen && !decorLightboxItem) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false)
        setDecorLightboxItem(null)
      }
      if (isLightboxOpen && e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % galleryImages.length)
      }
      if (isLightboxOpen && e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isLightboxOpen, decorLightboxItem, galleryImages.length])

  const handleQuickSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError('')
    setSubmitResult(null)

    if (!customerName.trim()) {
      setFormError('Vui lòng nhập họ và tên của bạn.')
      return
    }
    if (!isValidVietnamesePhone(phone)) {
      setFormError('Số điện thoại chưa đúng định dạng Việt Nam (10 số).')
      return
    }
    if (isPastIsoDate(dateIso)) {
      setFormError('Ngày dự kiến không được nhỏ hơn hôm nay. Vui lòng chọn ngày khác.')
      return
    }
    if (!consentAccepted) {
      setFormError('Vui lòng đánh dấu đồng ý cho Lưu Gia Palace liên hệ tư vấn trước khi gửi.')
      return
    }

    const cleanPhone = normalizeVietnamesePhone(phone)
    const vnDate = formatIsoToVn(dateIso)
    const decorDetail = selectedDecor
      ? ` Chọn mẫu Decor [${selectedDecor.code}] ${selectedDecor.title} (${selectedDecor.badgeText}).`
      : ''
    const customNoteDetail = extraNote.trim() ? ` Ghi chú: ${extraNote.trim()}.` : ''
    const eventType = eventTypeChoice
    const promoNote = selectedDecor
      ? `Mẫu [${selectedDecor.code}] ${selectedDecor.title} · ${room.highlightPerk}`
      : room.highlightPerk

    const payload = {
      leadId: `LGP-${Date.now().toString().slice(-5)}`,
      customerName: customerName.trim(),
      phone: cleanPhone,
      eventType,
      guestCountLabel: normalizeGuestCountLabel(guestCount, room.capacityLabel),
      roomCode: room.code,
      roomFloorLabel: `Tầng ${room.floor}`,
      expectedDate: vnDate,
      timeSlot,
      promoNote,
      note: `Khách đặt giữ lịch tại trang ${room.name} (Tầng ${room.floor}) cho ngày ${vnDate} lúc ${timeSlot}.${decorDetail}${customNoteDetail}`,
      source: `Trang phòng ${room.code}`,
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
      setExtraNote('')
      setConsentAccepted(false)
      pushToast(`Đã gửi yêu cầu giữ lịch ${room.name} (#${payload.leadId})!`, 'success')
    }
  }

  return (
    <div className="bg-white py-8 sm:py-10 lg:py-14 pb-24 lg:pb-16">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-stone-200/80 text-xs sm:text-sm text-stone-500">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Link to="/" className="hover:text-palace-emerald whitespace-nowrap">
              Trang chủ
            </Link>
            <span className="text-stone-300">/</span>
            <Link to="/he-thong-phong" className="hover:text-palace-emerald whitespace-nowrap">
              Hệ thống {rooms.length} phòng
            </Link>
            <span className="text-stone-300">/</span>
            <span className="text-stone-900 font-medium whitespace-nowrap">
              {room.name} · Tầng {room.floor}
            </span>
          </nav>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-palace-emerald font-medium hover:underline whitespace-nowrap"
          >
            <FiArrowLeft className="w-4 h-4" />
            Quay lại trang chủ
          </Link>
        </div>

        {/* Nội dung 2 cột */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Cột trái */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-palace-emerald/10 text-palace-emerald text-xs font-semibold uppercase tracking-wider">
                  TẦNG {room.floor} ·{' '}
                  {room.category === 'vip' ? 'PHÒNG VIP RIÊNG TƯ' : 'HỘI TRƯỜNG SỰ KIỆN'}
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-palace-gold/40 text-xs font-semibold">
                  Sức chứa: {room.capacityLabel}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-[42px] leading-tight font-medium text-stone-900">
                {room.name} — Lưu Gia Palace Tầng {room.floor}
              </h1>
              <p className="text-[15px] leading-relaxed text-stone-600">{room.description}</p>
            </div>

            {/* Bảng ảnh & thông số kỹ thuật chuẩn mẫu Lạc Hồng Palace */}
            <div className="space-y-3.5">
              <RoomSpecCard
                room={room}
                activeImage={galleryImages[activeImageIndex] ?? room.coverImage}
                variant="hero"
                onZoomClick={() => setIsLightboxOpen(true)}
              />

              {/* Bộ ảnh phụ chuyển góc chụp thực tế (gọn 3 góc tiêu biểu) */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {galleryImages.map((img, idx) => (
                  <button
                    key={`${room.id}-img-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`Xem ảnh ${idx + 1} của ${room.name}`}
                    className={`overflow-hidden rounded-xl h-20 sm:h-28 bg-stone-100 border-2 transition-all cursor-pointer ${
                      idx === activeImageIndex
                        ? 'border-palace-emerald ring-2 ring-palace-emerald/25'
                        : 'border-stone-200 opacity-75 hover:opacity-100 hover:border-palace-gold'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${room.name} góc ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Thông số & tiện ích */}
            <div className="rounded-2xl bg-editorial-cream p-6 sm:p-7 border border-stone-200/80 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-stone-900">
                Thông số không gian &amp; Tiện ích tiêu chuẩn
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-stone-700">
                <div className="flex items-center gap-2.5">
                  <FiLayers className="w-4 h-4 text-palace-emerald shrink-0" />
                  <span>
                    Vị trí: <strong>Tầng {room.floor}</strong> — 35 Nguyễn Đức Cảnh, Hải Phòng
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <FiUsers className="w-4 h-4 text-palace-emerald shrink-0" />
                  <span>
                    Sức chứa tiêu chuẩn: <strong>{room.capacityLabel}</strong>
                  </span>
                </div>
                {room.amenities.map((amen) => (
                  <div key={amen} className="flex items-center gap-2.5">
                    <FiCheckCircle className="w-4 h-4 text-palace-emerald shrink-0" />
                    <span>{amen}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-900">
                <FiGift className="w-4 h-4 text-palace-gold shrink-0" />
                <span>{room.highlightPerk}</span>
              </div>
            </div>

            {/* Bộ sưu tập Mẫu Decor 0đ chọn trực tiếp trong trang Chi tiết phòng */}
            <div id="chon-mau-decor" className="space-y-5">
              <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-palace-emerald">
                    BỘ SƯU TẬP DECOR 0 ĐỒNG
                  </p>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-900">
                    Chọn mẫu Decor lắp tại {room.name}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-stone-500">
                    Bố mẹ chọn sẵn concept yêu thích bên dưới để đính kèm luôn vào yêu cầu giữ lịch
                    phòng — in tên bé miễn phí, Sale tư vấn báo giá chi tiết.{' '}
                    <span className="italic">
                      (Ảnh tiệc thực tế đã được gia đình khách hàng &amp; đối tác trang trí của Lưu
                      Gia Palace đồng ý cho phép sử dụng).
                    </span>
                  </p>
                </div>

                {/* Bộ lọc Bé gái / Bé trai / Sinh nhật */}
                <div className="inline-flex flex-wrap sm:flex-nowrap shrink-0 items-center gap-1 p-1 rounded-full bg-[#F4F2EC] border border-stone-200/80 self-start">
                  {DECOR_FILTER_TABS.map((tab) => {
                    const isActive = decorFilter === tab.id
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setDecorFilter(tab.id)
                          setShowAllDecor(false)
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                          isActive
                            ? 'bg-palace-green text-white shadow-xs'
                            : 'text-stone-600 hover:text-palace-green'
                        }`}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {visibleDecor.map((dc) => {
                  const isPicked = selectedDecor?.id === dc.id
                  return (
                    <article
                      key={dc.id}
                      className={`group rounded-2xl overflow-hidden border transition-all flex flex-col bg-white ${
                        isPicked
                          ? 'border-palace-emerald ring-2 ring-palace-emerald/25 shadow-md'
                          : 'border-stone-200/90 shadow-xs hover:shadow-md hover:border-palace-emerald/45'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setDecorLightboxItem(dc)}
                        className="relative overflow-hidden aspect-[4/3] bg-editorial-cream cursor-zoom-in text-left"
                      >
                        <img
                          src={dc.image}
                          alt={dc.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-palace-dark/80 backdrop-blur-xs text-palace-gold text-[10.5px] font-bold">
                          {dc.code}
                        </span>
                        {isPicked && (
                          <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-palace-emerald text-white text-[10.5px] font-bold shadow-xs">
                            Đã chọn
                          </span>
                        )}
                        <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <FiZoomIn className="w-4 h-4" />
                        </span>
                      </button>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-semibold text-sm text-stone-900 leading-snug">
                              {dc.title}
                            </h3>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold shrink-0 ${
                                dc.badgeText === 'Bé gái'
                                  ? 'bg-pink-50 text-pink-700'
                                  : dc.badgeText === 'Bé trai'
                                    ? 'bg-emerald-50 text-palace-emerald'
                                    : 'bg-amber-50 text-amber-800'
                              }`}
                            >
                              {dc.badgeText}
                            </span>
                          </div>
                          <p className="text-xs text-stone-500 leading-relaxed line-clamp-2">
                            {dc.subtitle}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setDecorLightboxItem(dc)}
                            className="text-xs font-medium text-stone-500 hover:text-palace-emerald cursor-pointer"
                          >
                            Xem ảnh lớn
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDecor(isPicked ? null : dc)
                              if (!isPicked) {
                                if (dc.categoryKey === 'girl') setEventTypeChoice('Sinh nhật bé gái')
                                else if (dc.categoryKey === 'boy') setEventTypeChoice('Sinh nhật bé trai')
                                trackSelectDecorConcept(dc.code, dc.title, room.code)
                                pushToast(
                                  `Đã chọn mẫu [${dc.code}] ${dc.title} cho ${room.name}!`,
                                  'success',
                                )
                              }
                            }}
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                              isPicked
                                ? 'bg-palace-emerald text-white hover:bg-palace-green'
                                : 'bg-editorial-cream text-palace-green hover:bg-palace-emerald hover:text-white'
                            }`}
                          >
                            {isPicked ? '✓ Đang chọn mẫu này' : 'Chọn mẫu cho phòng này'}
                          </button>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>

              {filteredDecor.length > 6 && (
                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAllDecor((v) => !v)}
                    className="px-6 py-2.5 rounded-full bg-white border border-stone-300 hover:border-palace-emerald text-stone-700 hover:text-palace-emerald text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {showAllDecor
                      ? 'Thu gọn bớt mẫu decor'
                      : `Xem thêm ${remainingDecorCount} mẫu decor`}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Cột phải: Sticky Quick Inquiry Card */}
          <aside
            id="dat-tu-van-phong"
            className="scroll-mt-24 lg:col-span-4 lg:sticky lg:top-28 rounded-2xl bg-white p-6 sm:p-7 border-2 border-palace-gold/60 shadow-xl space-y-4"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-palace-emerald">
                GIỮ LỊCH &amp; BÁO GIÁ NHANH
              </span>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-stone-900">
                Đặt tư vấn {room.name}
              </h2>
              <p className="mt-1 text-xs font-medium text-amber-800">
                Đang chọn: Tầng {room.floor} · {room.name} · {room.capacityLabel}
              </p>
              {selectedDecor && (
                <div className="mt-2.5 px-3 py-2 rounded-lg bg-emerald-50 border border-palace-emerald/35 flex items-center justify-between gap-2 text-xs text-palace-green">
                  <span className="truncate">
                    <strong>Decor:</strong> [{selectedDecor.code}] {selectedDecor.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedDecor(null)}
                    aria-label="Bỏ chọn mẫu decor"
                    className="text-stone-400 hover:text-stone-700 shrink-0 cursor-pointer"
                  >
                    <FiX className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            <form noValidate className="space-y-3" onSubmit={handleQuickSubmit}>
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
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Họ và tên của bạn *"
                className="w-full h-11 px-3.5 rounded-lg border border-stone-200 text-base sm:text-sm focus:outline-none focus:border-palace-emerald"
              />
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Số điện thoại nhận báo giá Zalo *"
                className="w-full h-11 px-3.5 rounded-lg border border-stone-200 text-base sm:text-sm focus:outline-none focus:border-palace-emerald"
              />
              <div className="relative">
                <select
                  aria-label="Loại tiệc"
                  value={eventTypeChoice}
                  onChange={(e) => setEventTypeChoice(e.target.value)}
                  className="w-full h-11 pl-3.5 pr-9 rounded-lg bg-white border border-stone-200 text-base sm:text-sm leading-[42px] text-stone-700 appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                >
                  <option value="Sinh nhật bé trai">Sinh nhật bé trai</option>
                  <option value="Sinh nhật bé gái">Sinh nhật bé gái</option>
                  <option value="Tiệc thôi nôi bé (1 tuổi)">Tiệc thôi nôi bé (1 tuổi)</option>
                  <option value="Đặt Phòng VIP gia đình / Sinh nhật">
                    Đặt Phòng VIP gia đình / Tiếp khách
                  </option>
                </select>
                <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
              <input
                type="text"
                inputMode="numeric"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder={`Số lượng khách dự kiến (VD: ${room.capacityLabel})`}
                className="w-full h-11 px-3.5 rounded-lg border border-stone-200 text-base sm:text-sm focus:outline-none focus:border-palace-emerald"
              />
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-2.5 items-end">
                <div className="space-y-1">
                  <label className="block text-[11px] font-medium text-stone-500">
                    Ngày dự kiến
                  </label>
                  <input
                    type="date"
                    min={todayIso}
                    value={dateIso}
                    onChange={(e) => setDateIso(e.target.value)}
                    className="w-full min-w-0 max-w-full h-11 px-3 rounded-lg border border-stone-200 text-base sm:text-sm leading-none text-stone-700 focus:outline-none focus:border-palace-emerald"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] font-medium text-stone-500">
                    Khung giờ tiệc
                  </label>
                  <div className="relative">
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full h-11 pl-3 pr-8 rounded-lg bg-white border border-stone-200 text-base sm:text-sm leading-[42px] text-stone-700 appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <input
                  type="text"
                  value={extraNote}
                  onChange={(e) => setExtraNote(e.target.value)}
                  placeholder="Ghi chú thêm (tông màu, sắp xếp — không bắt buộc)"
                  className="w-full h-11 px-3.5 rounded-lg border border-stone-200 text-base sm:text-sm focus:outline-none focus:border-palace-emerald"
                />
                <p className="text-[10.5px] text-stone-400">
                  Tên bé tùy chọn; vui lòng không ghi thông tin sức khỏe chi tiết.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-editorial-cream text-xs text-stone-700 flex items-start gap-2">
                <FiGift className="w-4 h-4 text-palace-emerald shrink-0 mt-0.5" />
                <span>
                  <strong>Ưu đãi:</strong> Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT) ·
                  Tặng Chú hề từ 60 khách (6 bàn).
                </span>
              </div>

              <ConsentCheckbox
                id="room-detail-consent"
                checked={consentAccepted}
                onChange={setConsentAccepted}
              />

              {formError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
                  <FiAlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <LeadFeedbackBanner result={submitResult} summaryText={lastSummary} />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-lg bg-palace-coral hover:bg-[#d65342] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {isSubmitting ? 'Đang gửi yêu cầu...' : 'Gửi thông tin cho Sale tư vấn'}
              </button>
            </form>
          </aside>
        </div>

        {/* So sánh thông số các sảnh tiệc & Phòng VIP khác (lưới 2 cột chuẩn ảnh mẫu) */}
        <section className="mt-14 pt-10 border-t border-stone-200/80 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-palace-emerald">
                SO SÁNH THÔNG SỐ CÁC PHÒNG KHÁC
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-900">
                Tham khảo thêm các sảnh tiệc &amp; Phòng VIP theo tầng
              </h2>
            </div>

            <Link
              to="/he-thong-phong"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-palace-emerald hover:underline shrink-0"
            >
              <span>Xem đủ {rooms.length} không gian</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Bộ lọc theo tầng */}
          <div className="flex flex-wrap items-center gap-2">
            {FLOOR_FILTER_TABS.map((tab) => {
              const isSelected = selectedDirectoryFloor === tab.id
              return (
                <button
                  key={String(tab.id)}
                  type="button"
                  onClick={() => setSelectedDirectoryFloor(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-palace-emerald text-white shadow-xs'
                      : 'bg-editorial-gray text-stone-600 border border-stone-200 hover:border-palace-emerald'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {comparedRooms.map((item) => (
              <RoomSpecCard
                key={item.id}
                room={item}
                variant="compact"
                showPhoto={false}
                linkToDetail
              />
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox phóng to mẫu Decor */}
      {decorLightboxItem && (
        <div className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-6">
          <button
            type="button"
            onClick={() => setDecorLightboxItem(null)}
            aria-label="Đóng ảnh mẫu Decor"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <FiX className="w-5 h-5" />
          </button>
          <img
            src={decorLightboxItem.image}
            alt={decorLightboxItem.title}
            className="max-h-[72vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
          />
          <div className="mt-4 max-w-xl text-center space-y-2">
            <p className="text-xs font-bold text-palace-gold">
              {decorLightboxItem.code} · {decorLightboxItem.badgeText}
            </p>
            <p className="text-sm sm:text-base font-semibold text-white">
              {decorLightboxItem.title}
            </p>
            <p className="text-xs text-stone-300">{decorLightboxItem.subtitle}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedDecor(decorLightboxItem)
                if (decorLightboxItem.categoryKey === 'girl') setEventTypeChoice('Sinh nhật bé gái')
                else if (decorLightboxItem.categoryKey === 'boy') setEventTypeChoice('Sinh nhật bé trai')
                trackSelectDecorConcept(decorLightboxItem.code, decorLightboxItem.title, room.code)
                pushToast(
                  `Đã chọn mẫu [${decorLightboxItem.code}] ${decorLightboxItem.title} cho ${room.name}!`,
                  'success',
                )
                setDecorLightboxItem(null)
              }}
              className="mt-1 px-6 py-2.5 rounded-full bg-palace-gold hover:bg-[#e1bd48] text-palace-dark text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              Chọn mẫu {decorLightboxItem.code} cho {room.name}
            </button>
          </div>
        </div>
      )}

      {/* Lightbox phóng to ảnh phòng */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Đóng ảnh phóng to"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <FiX className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveImageIndex((activeImageIndex - 1 + galleryImages.length) % galleryImages.length)
            }
            aria-label="Ảnh trước"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-palace-emerald text-white flex items-center justify-center cursor-pointer"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>
          <img
            src={galleryImages[activeImageIndex] ?? room.coverImage}
            alt={room.name}
            className="max-h-[82vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
          />
          <button
            type="button"
            onClick={() => setActiveImageIndex((activeImageIndex + 1) % galleryImages.length)}
            aria-label="Ảnh tiếp theo"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-palace-emerald text-white flex items-center justify-center cursor-pointer"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
          <p className="mt-4 text-xs text-palace-gold">
            {room.name} · Ảnh {activeImageIndex + 1} / {galleryImages.length}
          </p>
        </div>
      )}

      {/* Thanh CTA cố định đáy trên Mobile (tự ẩn khi đã cuộn tới form để không che nút gửi) */}
      <div
        className={`fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-stone-200 px-4 py-3 flex items-center gap-2.5 shadow-2xl transition-transform duration-200 ${
          hideBottomCta ? 'translate-y-full pointer-events-none' : 'translate-y-0'
        }`}
      >
        <a
          href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
          className="px-4 py-2.5 rounded-lg border border-palace-emerald text-palace-emerald text-xs font-semibold inline-flex items-center gap-1.5 shrink-0"
        >
          <FiPhoneCall className="w-4 h-4" />
          <span>Gọi ngay</span>
        </a>
        <a
          href="#dat-tu-van-phong"
          className="flex-1 py-2.5 rounded-lg bg-palace-coral text-white text-xs font-semibold text-center"
        >
          Giữ lịch {room.name} (Tầng {room.floor})
        </a>
      </div>
    </div>
  )
}
