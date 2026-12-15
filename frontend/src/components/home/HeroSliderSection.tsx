import { useEffect, useState, type FormEvent } from 'react'
import { FiChevronDown, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '../../context/useAppStore'
import { HERO_SLIDES } from '../../data/mockData'

function isValidVietnamesePhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s.-]/g, '')
  return /^0(3|5|7|8|9)\d{8}$/.test(cleaned)
}

function formatIsoToVn(isoDate: string): string {
  const [y, m, d] = isoDate.split('-')
  if (!y || !m || !d) return isoDate
  return `${d}/${m}/${y}`
}

export default function HeroSliderSection() {
  const { addInquiry, prefillBooking, pushToast } = useAppStore()
  const navigate = useNavigate()

  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Quick booking bar state
  const [partyDate, setPartyDate] = useState('2026-12-20')
  const [partyType, setPartyType] = useState<'be-trai' | 'be-gai'>('be-trai')
  const [tableCount, setTableCount] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [isPaused])

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
  }

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault()
    const eventLabel = partyType === 'be-trai' ? 'Sinh nhật bé trai' : 'Sinh nhật bé gái'

    if (!phone.trim()) {
      prefillBooking({
        eventType: partyType,
        note: `Quan tâm tiệc ${eventLabel} ngày ${formatIsoToVn(partyDate)}${tableCount ? `, dự kiến ${tableCount}` : ''}.`,
      })
      navigate('/lien-he')
      return
    }

    if (!isValidVietnamesePhone(phone)) {
      pushToast('Số điện thoại chưa đúng định dạng Việt Nam (10 số).', 'error')
      return
    }

    const vnDate = formatIsoToVn(partyDate)
    const numericTables = Number((tableCount.match(/\d+/) ?? ['0'])[0])
    const created = addInquiry({
      customerName: `Phụ huynh (${phone.trim()})`,
      phone: phone.trim(),
      eventType: eventLabel,
      guestCountLabel: tableCount.trim() || 'Chưa rõ số bàn',
      roomCode: numericTables >= 6 ? 'HTL' : numericTables >= 3 ? 'HTN' : 'V3',
      roomFloorLabel: numericTables >= 3 ? 'Tầng 5' : 'Tầng 1',
      expectedDate: vnDate,
      timeSlot: '18:00',
      promoNote:
        numericTables >= 6
          ? 'Đủ ĐK: Trọn gói Decor 0đ + Tặng Chú hề + Free mang rượu'
          : 'Tư vấn gói Decor 0đ (bill ≥ 6tr) + Free mang rượu',
      initialNote: `Đặt nhanh từ thanh Hero: ${eventLabel} ngày ${vnDate}, quy mô ${tableCount || 'tư vấn thêm'}.`,
      source: 'Thanh đặt nhanh Hero',
    })

    setPhone('')
    setTableCount('')
    pushToast(
      `Đã giữ lịch #${created.id}! Sale sẽ gọi & gửi báo giá Zalo trong 5 phút.`,
      'success',
    )
  }

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[600px] sm:min-h-[650px] lg:min-h-[calc(100vh-77px)] overflow-hidden bg-[#062119] group flex flex-col justify-between"
    >
      {/* Cross-fade ảnh tiệc Sinh nhật, Thôi nôi & Đại sảnh thực tế */}
      {HERO_SLIDES.map((slide, idx) => (
        <img
          key={slide.id}
          src={slide.image}
          alt={slide.caption}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ${
            idx === activeIndex ? 'opacity-36 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
        />
      ))}

      {/* Lớp phủ xanh ngọc hoàng gia sâu chuẩn mẫu gốc */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#051F17]/95 via-[#07291F]/84 to-[#051F17]/72 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#041812] via-transparent to-[#041812]/55 pointer-events-none" />

      {/* Nút điều hướng Slide trái/phải */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Ảnh trước"
        className="hidden sm:flex absolute left-4 lg:left-7 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-palace-emerald/90 text-white border border-white/20 backdrop-blur-xs items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
      >
        <FiChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label="Ảnh tiếp theo"
        className="hidden sm:flex absolute right-4 lg:right-7 top-[42%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-palace-emerald/90 text-white border border-white/20 backdrop-blur-xs items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
      >
        <FiChevronRight className="w-5 h-5" />
      </button>

      {/* Khối nội dung chính phía trên */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 lg:px-10 pt-14 sm:pt-18 lg:pt-20 pb-10">
        <div className="max-w-2xl space-y-5">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-palace-gold">
            35 NGUYỄN ĐỨC CẢNH · LÊ CHÂN · HẢI PHÒNG
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] leading-[1.06] font-medium text-white">
            Tiệc thôi nôi &amp; sinh nhật bé{' '}
            <span className="italic text-palace-gold font-normal">trọn gói</span>
          </h1>

          <p className="text-sm sm:text-base text-stone-200/90 leading-relaxed max-w-xl">
            Bố mẹ chỉ cần đến dự. Phòng riêng từ 1 đến 30 bàn, decor in tên bé, chú hề hoạt náo và
            hải sản Hải Phòng lên bàn nóng hổi.
          </p>

          {/* 3 viên ưu đãi viền vàng mảnh chuẩn ảnh mẫu */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="px-3.5 py-1.5 rounded-full bg-white/6 border border-palace-gold/40 text-xs font-medium text-palace-gold">
              Decor 0đ · bill từ 6 triệu
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/6 border border-palace-gold/40 text-xs font-medium text-palace-gold">
              Tặng chú hề · tiệc từ 6 bàn
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white/6 border border-palace-gold/40 text-xs font-medium text-palace-gold">
              Free mang rượu
            </span>
          </div>

          {/* 2 nút CTA chính */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <a
              href="#dat-ban-cho-be"
              className="px-6 py-3.5 rounded-full bg-palace-gold hover:bg-[#e1bd48] text-palace-dark text-xs sm:text-sm font-bold shadow-lg transition-colors"
            >
              Nhận báo giá trong 5 phút
            </a>
            <Link
              to="/decor-0-dong"
              className="px-6 py-3.5 rounded-full bg-white/8 hover:bg-white/15 border border-white/25 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              Xem mẫu decor
            </Link>
          </div>
        </div>
      </div>

      {/* Thanh giữ ngày & nhận báo giá nhanh màu trắng nổi đáy Hero */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-6 lg:px-10 pb-8 sm:pb-10 space-y-3">
        <form
          onSubmit={handleQuickSubmit}
          className="rounded-2xl bg-white p-4 sm:p-5 shadow-2xl border border-palace-gold/30 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end"
        >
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
              value={partyDate}
              onChange={(e) => setPartyDate(e.target.value)}
              className="w-full h-11 px-3 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-stone-800 font-medium focus:outline-none focus:border-palace-emerald"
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
                className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm leading-[42px] text-stone-800 font-medium appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
              >
                <option value="be-trai">Sinh nhật bé trai</option>
                <option value="be-gai">Sinh nhật bé gái</option>
              </select>
              <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-1">
            <label
              htmlFor="hero-tables"
              className="block text-[10.5px] font-bold tracking-wider uppercase text-stone-400"
            >
              Số bàn (10 khách/bàn)
            </label>
            <input
              id="hero-tables"
              type="text"
              value={tableCount}
              onChange={(e) => setTableCount(e.target.value)}
              placeholder="Ví dụ: 8 bàn"
              className="w-full h-11 px-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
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
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="09xx xxx xxx"
              className="w-full h-11 px-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <button
              type="submit"
              className="w-full h-11 px-5 rounded-xl bg-palace-green hover:bg-palace-emerald text-palace-gold hover:text-white text-xs sm:text-[13px] font-bold tracking-wide uppercase transition-colors cursor-pointer shadow-md"
            >
              Giữ ngày &amp; nhận báo giá
            </button>
          </div>
        </form>

        {/* Chấm chuyển slide nhỏ tinh tế */}
        <div className="flex items-center justify-between text-[11px] text-stone-400 px-1">
          <span className="truncate">{HERO_SLIDES[activeIndex].caption}</span>
          <div className="flex items-center gap-1.5 shrink-0 ml-4">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Xem ảnh ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-6 bg-palace-gold' : 'w-2 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
