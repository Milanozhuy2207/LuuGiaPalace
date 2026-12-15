import { useEffect, useState } from 'react'
import {
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiMapPin,
  FiPhoneCall,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { BRAND_INFO, HERO_SLIDES } from '../../data/mockData'

export default function HeroSliderSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [isPaused])

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
  }

  const currentSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0]

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full min-h-[calc(100vh-77px)] overflow-hidden bg-[#051d15] group flex flex-col justify-between"
    >
      {/* Bộ ảnh tiệc Thôi nôi, Sinh nhật & Không gian sảnh chạy tự động mượt mà */}
      {HERO_SLIDES.map((slide, idx) => (
        <img
          key={slide.id}
          src={slide.image}
          alt={slide.caption}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ease-out ${
            idx === activeIndex
              ? 'opacity-80 scale-100'
              : 'opacity-0 scale-105 pointer-events-none'
          }`}
        />
      ))}

      {/* Lớp phủ xanh ngọc chuyển sắc tinh tế: giữ ảnh sáng đẹp bên phải, chữ sắc nét bên trái */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#041b13]/92 via-[#06241a]/72 to-[#041b13]/28 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#041811]/95 via-transparent to-[#041811]/45 pointer-events-none"
      />

      {/* Nút mũi tên chuyển ảnh hai bên */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Ảnh trước"
        className="hidden sm:flex absolute left-4 lg:left-7 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/35 hover:bg-palace-emerald/90 text-white border border-white/25 backdrop-blur-xs items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
      >
        <FiChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label="Ảnh tiếp theo"
        className="hidden sm:flex absolute right-4 lg:right-7 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/35 hover:bg-palace-emerald/90 text-white border border-white/25 backdrop-blur-xs items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
      >
        <FiChevronRight className="w-5 h-5" />
      </button>

      {/* Nội dung mở màn tinh giản ở giữa màn hình */}
      <div className="relative z-10 flex-1 flex items-center max-w-[1360px] w-full mx-auto px-6 lg:px-10 py-14 sm:py-16">
        <div className="max-w-2xl space-y-5 sm:space-y-6">
          <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-palace-gold">
            <span className="w-7 h-[1px] bg-palace-gold" />
            <span>35 NGUYỄN ĐỨC CẢNH · LÊ CHÂN · HẢI PHÒNG</span>
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] leading-[1.06] font-medium text-white drop-shadow-sm">
            Tiệc thôi nôi &amp; sinh nhật bé{' '}
            <span className="italic text-palace-gold font-normal">trọn gói</span>
          </h1>

          <p className="text-sm sm:text-base text-stone-100/90 leading-relaxed max-w-xl">
            Trung tâm tổ chức tiệc gia đình &amp; phòng VIP riêng tư từ 1 đến 30 bàn tại trung tâm
            Hải Phòng. Bố mẹ chỉ cần đến dự — trọn vẹn từ không gian, trang trí in tên bé đến ẩm
            thực hải sản nóng hổi.
          </p>

          {/* 3 điểm nhấn cốt lõi gọn gàng */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="px-3.5 py-1.5 rounded-full bg-[#062119]/75 backdrop-blur-xs border border-palace-gold/45 text-xs font-medium text-palace-gold">
              Trọn gói Decor 0đ
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-[#062119]/75 backdrop-blur-xs border border-palace-gold/45 text-xs font-medium text-palace-gold">
              Tặng chú hề hoạt náo
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-[#062119]/75 backdrop-blur-xs border border-palace-gold/45 text-xs font-medium text-palace-gold">
              Free mang rượu vào phòng
            </span>
          </div>

          {/* 2 nút điều hướng chính để khách chủ động thao tác */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <Link
              to="/he-thong-phong"
              className="px-7 py-3.5 rounded-full bg-palace-gold hover:bg-[#e1bd48] text-palace-dark text-xs sm:text-sm font-bold tracking-wide uppercase shadow-lg inline-flex items-center gap-2 transition-colors"
            >
              <span>Khám phá Phòng tiệc</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/gioi-thieu"
              className="px-6 py-3.5 rounded-full bg-[#062119]/65 hover:bg-[#062119]/90 backdrop-blur-xs border border-white/30 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              Về Lưu Gia Palace
            </Link>
          </div>
        </div>
      </div>

      {/* Thanh thông tin cơ bản + bộ chọn ảnh tròn ở đáy màn hình mở */}
      <div className="relative z-10 border-t border-white/15 bg-[#041811]/75 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto px-6 pr-16 lg:px-10 lg:pr-24 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Thông tin cơ bản: Địa chỉ, Giờ mở cửa, Hotline */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-[13px] text-stone-200">
            <span className="inline-flex items-center gap-2">
              <FiMapPin className="w-4 h-4 text-palace-gold shrink-0" />
              <span>{BRAND_INFO.address}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <FiClock className="w-4 h-4 text-palace-gold shrink-0" />
              <span>09h00 – 22h30 hằng ngày</span>
            </span>
            <a
              href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 font-semibold text-palace-gold hover:underline"
            >
              <FiPhoneCall className="w-4 h-4 shrink-0" />
              <span>
                {BRAND_INFO.hotlinePrimary} · {BRAND_INFO.hotlineSecondary}
              </span>
            </a>
          </div>

          {/* Bộ ảnh thumbnail tròn chuyển slide + mô tả ngắn */}
          <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0">
            <span className="hidden xl:inline text-[11.5px] text-stone-300 max-w-[260px] truncate">
              {currentSlide.caption}
            </span>
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Xem ảnh ${idx + 1}: ${slide.caption}`}
                    className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 transition-all cursor-pointer ${
                      isActive
                        ? 'border-palace-gold scale-110 shadow-[0_0_16px_rgba(212,175,55,0.55)]'
                        : 'border-white/30 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.caption}
                      className="w-full h-full object-cover"
                    />
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
