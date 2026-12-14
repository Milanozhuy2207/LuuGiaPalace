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
import { useAppStore } from '../../context/useAppStore'
import {
  BRAND_INFO,
  FLOOR_DIRECTORY,
  TIME_SLOTS,
  type RoomFloor,
  type RoomItem,
} from '../../data/mockData'

const FLOOR_NUMBERS: RoomFloor[] = [1, 5, 6, 7]

function isValidVietnamesePhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s.-]/g, '')
  return /^0(3|5|7|8|9)\d{8}$/.test(cleaned)
}

function formatIsoToVn(isoDate: string): string {
  const [y, m, d] = isoDate.split('-')
  if (!y || !m || !d) return isoDate
  return `${d}/${m}/${y}`
}

export default function RoomDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { rooms } = useAppStore()
  const room = rooms.find((r) => r.slug === slug) ?? rooms[3] ?? rooms[0]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  return <RoomDetailView key={room.id} room={room} />
}

function RoomDetailView({ room }: { room: RoomItem }) {
  const { rooms, decorGallery, addInquiry, pushToast } = useAppStore()
  const galleryImages = [room.coverImage, ...room.gallery].slice(0, 4)
  const relatedRooms = rooms.filter((r) => r.id !== room.id).slice(0, 3)

  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [selectedDirectoryFloor, setSelectedDirectoryFloor] = useState<'all' | RoomFloor>('all')

  const directoryRooms =
    selectedDirectoryFloor === 'all'
      ? rooms
      : rooms.filter((r) => r.floor === selectedDirectoryFloor)

  // Quick inquiry form state
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [guestCount, setGuestCount] = useState('')
  const [dateIso, setDateIso] = useState('2026-12-20')
  const [timeSlot, setTimeSlot] = useState('18:00')
  const [formError, setFormError] = useState('')
  const [submittedCode, setSubmittedCode] = useState<string | null>(null)

  useEffect(() => {
    if (!isLightboxOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false)
      if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % galleryImages.length)
      }
      if (e.key === 'ArrowLeft') {
        setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isLightboxOpen, galleryImages.length])

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault()
    setFormError('')
    setSubmittedCode(null)

    if (!customerName.trim()) {
      setFormError('Vui lòng nhập họ và tên của bạn.')
      return
    }
    if (!isValidVietnamesePhone(phone)) {
      setFormError('Số điện thoại chưa đúng định dạng Việt Nam (10 số).')
      return
    }

    const vnDate = formatIsoToVn(dateIso)
    const created = addInquiry({
      customerName,
      phone,
      eventType: room.category === 'vip' ? 'Đặt Phòng VIP riêng tư' : 'Đặt Hội trường sự kiện',
      guestCountLabel: guestCount.trim() || room.capacityLabel,
      roomCode: room.code,
      roomFloorLabel: `Tầng ${room.floor}`,
      expectedDate: vnDate,
      timeSlot,
      promoNote: room.highlightPerk,
      initialNote: `Khách đặt tư vấn trực tiếp tại trang ${room.name} (Tầng ${room.floor}) cho ngày ${vnDate} lúc ${timeSlot}.`,
      source: `Trang phòng ${room.code}`,
    })

    setSubmittedCode(created.id)
    setCustomerName('')
    setPhone('')
    setGuestCount('')
    pushToast(`Đã gửi yêu cầu giữ lịch ${room.name} (#${created.id})!`, 'success')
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

            {/* Ảnh chính & bộ ảnh phụ tương tác */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="relative w-full overflow-hidden rounded-2xl h-[280px] sm:h-[430px] bg-stone-100 shadow-md group cursor-zoom-in block text-left"
              >
                <img
                  src={galleryImages[activeImageIndex] ?? room.coverImage}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                <span className="absolute bottom-3.5 right-3.5 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-xs text-white text-xs font-medium inline-flex items-center gap-1.5">
                  <FiZoomIn className="w-3.5 h-3.5" />
                  <span>
                    Ảnh {activeImageIndex + 1} / {galleryImages.length}
                  </span>
                </span>
              </button>

              <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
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

            {/* Mẫu Decor gợi ý */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
                Mẫu Decor thực tế lắp đẹp tại {room.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {decorGallery.slice(0, 2).map((dc) => (
                  <div
                    key={dc.id}
                    className="rounded-xl overflow-hidden border border-stone-200 bg-white shadow-xs"
                  >
                    <img src={dc.image} alt={dc.title} className="w-full h-48 object-cover" />
                    <div className="p-4">
                      <span className="text-[11px] font-semibold uppercase text-palace-emerald">
                        {dc.categoryLabel}
                      </span>
                      <h3 className="mt-1 font-semibold text-sm text-stone-900">{dc.title}</h3>
                      <p className="mt-1 text-xs text-stone-500">{dc.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cột phải: Sticky Quick Inquiry Card */}
          <aside
            id="dat-tu-van-phong"
            className="lg:col-span-4 lg:sticky lg:top-28 rounded-2xl bg-white p-6 sm:p-7 border-2 border-palace-gold/60 shadow-xl space-y-4"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-palace-emerald">
                GIỮ LỊCH &amp; BÁO GIÁ NHANH
              </span>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-stone-900">
                Đặt tư vấn {room.name}
              </h2>
              <p className="mt-1 text-xs font-medium text-amber-800">
                Đang chọn: Tầng {room.floor} · Mã {room.code} · {room.capacityLabel}
              </p>
            </div>

            <form className="space-y-3" onSubmit={handleQuickSubmit}>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Họ và tên của bạn *"
                className="w-full h-11 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Số điện thoại nhận báo giá Zalo *"
                className="w-full h-11 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
              <input
                type="text"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder={`Số khách / Số bàn (VD: ${room.capacityLabel})`}
                className="w-full h-11 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
              <div className="grid grid-cols-2 gap-2.5 items-end">
                <div className="space-y-1">
                  <label className="block text-[11px] font-medium text-stone-500">
                    Ngày dự kiến
                  </label>
                  <input
                    type="date"
                    value={dateIso}
                    onChange={(e) => setDateIso(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-stone-200 text-xs sm:text-sm leading-none text-stone-700 focus:outline-none focus:border-palace-emerald"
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
                      className="w-full h-11 pl-3 pr-8 rounded-lg bg-white border border-stone-200 text-xs sm:text-sm text-stone-700 appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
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

              <div className="p-3 rounded-lg bg-editorial-cream text-xs text-stone-700 flex items-start gap-2">
                <FiGift className="w-4 h-4 text-palace-emerald shrink-0 mt-0.5" />
                <span>
                  <strong>Ưu đãi:</strong> Free Decor từ bill 6tr · Tặng Chú hề từ ≥ 6 bàn.
                </span>
              </div>

              {formError && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
                  <FiAlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              {submittedCode && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-palace-emerald/40 text-xs text-palace-green flex items-start gap-2">
                  <FiCheckCircle className="w-4 h-4 text-palace-emerald shrink-0 mt-0.5" />
                  <span>
                    Đã giữ yêu cầu <strong>#{submittedCode}</strong> cho {room.name}. Sale sẽ liên
                    hệ qua Zalo trong 5 phút!
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-palace-coral hover:bg-[#d65342] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Gửi thông tin cho Sale tư vấn
              </button>
            </form>
          </aside>
        </div>

        {/* Khám phá các không gian khác */}
        <section className="mt-14 pt-10 border-t border-stone-200/80 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-palace-emerald">
                KHÔNG GIAN KHÁC
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-stone-900">
                Tham khảo thêm các phòng tiệc &amp; Phòng VIP
              </h2>
            </div>
            <Link
              to="/he-thong-phong"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-palace-emerald hover:underline"
            >
              <span>Xem đủ {rooms.length} không gian</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedRooms.map((item) => (
              <Link
                key={item.id}
                to={`/rooms/${item.slug}`}
                className="group rounded-2xl overflow-hidden border border-stone-200/80 bg-white hover:border-palace-emerald/50 hover:shadow-md transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-stone-100">
                  <img
                    src={item.coverImage}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-palace-emerald">
                    Tầng {item.floor} · {item.capacityLabel}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-stone-900 group-hover:text-palace-emerald transition-colors">
                    {item.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Danh bạ 4 tầng & Chuyển nhanh giữa 10 phòng (đặt trong trang Chi tiết phòng) */}
          <div className="mt-10 pt-8 border-t border-stone-200/80 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-palace-emerald">
                SƠ ĐỒ 4 TẦNG &amp; CHUYỂN NHANH {rooms.length} PHÒNG
              </p>
              {selectedDirectoryFloor !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedDirectoryFloor('all')}
                  className="text-xs font-semibold text-palace-emerald hover:underline cursor-pointer"
                >
                  Xem đủ {rooms.length} phòng
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {FLOOR_DIRECTORY.map((floor, idx) => {
                const floorNum = FLOOR_NUMBERS[idx]
                const isSelectedFloor = selectedDirectoryFloor === floorNum
                const floorCount = rooms.filter((r) => r.floor === floorNum).length
                return (
                  <button
                    key={floor.floorLabel}
                    type="button"
                    onClick={() =>
                      setSelectedDirectoryFloor(isSelectedFloor ? 'all' : floorNum)
                    }
                    className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                      isSelectedFloor
                        ? 'bg-palace-dark text-white border-palace-gold shadow-md'
                        : 'bg-editorial-gray/70 border-stone-200/80 hover:border-palace-emerald/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={`text-[11px] font-semibold tracking-wider uppercase ${
                          isSelectedFloor ? 'text-palace-gold' : 'text-palace-emerald'
                        }`}
                      >
                        {floor.floorLabel}
                      </p>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                          isSelectedFloor
                            ? 'bg-palace-gold/20 text-palace-gold'
                            : 'bg-white text-stone-600'
                        }`}
                      >
                        {floorCount} phòng
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed font-medium ${
                        isSelectedFloor ? 'text-stone-200' : 'text-stone-700'
                      }`}
                    >
                      {floor.roomsSummary}
                    </p>
                  </button>
                )
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {directoryRooms.map((item) => {
                const isCurrent = item.id === room.id
                return (
                  <Link
                    key={item.id}
                    to={`/rooms/${item.slug}`}
                    className={`rounded-xl p-3.5 border transition-all flex flex-col justify-between gap-2 ${
                      isCurrent
                        ? 'bg-palace-dark text-white border-palace-gold shadow-sm'
                        : 'bg-white border-stone-200/90 hover:border-palace-emerald hover:shadow-xs'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            isCurrent
                              ? 'bg-palace-gold text-palace-dark'
                              : 'bg-palace-dark text-palace-gold'
                          }`}
                        >
                          {item.code}
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            isCurrent ? 'text-stone-300' : 'text-stone-500'
                          }`}
                        >
                          Tầng {item.floor}
                        </span>
                      </div>
                      <p
                        className={`mt-2 font-serif text-base font-semibold ${
                          isCurrent ? 'text-white' : 'text-stone-900'
                        }`}
                      >
                        {item.name}
                      </p>
                      <p
                        className={`mt-0.5 text-[11.5px] ${
                          isCurrent ? 'text-stone-300' : 'text-stone-600'
                        }`}
                      >
                        {item.capacityLabel}
                      </p>
                    </div>
                    <span
                      className={`text-[11.5px] font-semibold ${
                        isCurrent ? 'text-palace-gold' : 'text-palace-emerald'
                      }`}
                    >
                      {isCurrent ? 'Đang xem phòng này' : 'Xem chi tiết →'}
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      </div>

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

      {/* Thanh CTA cố định đáy trên Mobile */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-stone-200 px-4 py-3 flex items-center gap-2.5 shadow-2xl">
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
          Giữ lịch {room.code} (Tầng {room.floor})
        </a>
      </div>
    </div>
  )
}
