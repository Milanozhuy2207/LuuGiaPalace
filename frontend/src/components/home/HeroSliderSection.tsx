import { useEffect, useState } from 'react'
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { HERO_SLIDES } from '../../data/mockData'

export default function HeroSliderSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [isPaused])

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
  }

  const activeSlide = HERO_SLIDES[activeIndex]

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[540px] sm:h-[640px] lg:h-[760px] overflow-hidden bg-palace-dark group"
    >
      {/* Cross-fade mượt giữa các ảnh kiến trúc */}
      {HERO_SLIDES.map((slide, idx) => (
        <img
          key={slide.id}
          src={slide.image}
          alt={slide.caption}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000 ${
            idx === activeIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
        />
      ))}

      {/* Lớp phủ gradient tinh tế tôn chữ Editorial & chiều sâu ánh sáng */}
      <div className="absolute inset-0 bg-gradient-to-t from-palace-dark/88 via-palace-dark/28 to-palace-dark/35 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-palace-dark/65 via-transparent to-transparent pointer-events-none" />

      {/* Nút điều hướng Slide trái/phải */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Ảnh trước"
        className="hidden sm:flex absolute left-5 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/35 hover:bg-palace-emerald/90 text-white border border-white/25 backdrop-blur-xs items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
      >
        <FiChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label="Ảnh tiếp theo"
        className="hidden sm:flex absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/35 hover:bg-palace-emerald/90 text-white border border-white/25 backdrop-blur-xs items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
      >
        <FiChevronRight className="w-5 h-5" />
      </button>

      {/* Khối nội dung Editorial Luxury phía đáy ảnh */}
      <div className="absolute inset-x-0 bottom-0 z-10 pb-8 sm:pb-12 pt-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          {/* Cột trái: Tiêu đề + mô tả + CTA */}
          <div className="max-w-2xl space-y-3.5 text-white">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-palace-gold">
              LƯU GIA PALACE · 35 NGUYỄN ĐỨC CẢNH · HẢI PHÒNG
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[56px] leading-[1.08] font-medium text-white drop-shadow-sm">
              Trọn vẹn khoảnh khắc sang trọng bên người thân yêu
            </h1>
            <p className="text-xs sm:text-[15px] text-stone-200 leading-relaxed max-w-xl">
              {activeSlide.caption}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/lien-he"
                className="px-6 py-3 rounded-lg bg-palace-emerald hover:bg-palace-green text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-lg transition-colors"
              >
                <span>Đặt lịch xem phòng</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/he-thong-phong"
                className="px-5 py-3 rounded-lg bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-medium transition-colors"
              >
                Khám phá 10 không gian
              </Link>
            </div>
          </div>

          {/* Cột phải: Chỉ số nổi bật + Thanh điều hướng chấm slide */}
          <div className="flex flex-col items-start lg:items-end gap-4">
            <div className="hidden sm:grid grid-cols-3 divide-x divide-white/15 rounded-2xl bg-palace-dark/65 backdrop-blur-md border border-palace-gold/30 px-5 py-3.5 text-white shadow-xl">
              <div className="pr-5">
                <p className="font-serif text-2xl font-semibold text-palace-gold">10</p>
                <p className="text-[11px] text-stone-300 whitespace-nowrap">Phòng VIP &amp; Sảnh</p>
              </div>
              <div className="px-5">
                <p className="font-serif text-2xl font-semibold text-palace-gold">6 – 300</p>
                <p className="text-[11px] text-stone-300 whitespace-nowrap">Sức chứa linh hoạt</p>
              </div>
              <div className="pl-5">
                <p className="font-serif text-2xl font-semibold text-palace-gold">0 Đồng</p>
                <p className="text-[11px] text-stone-300 whitespace-nowrap">Decor từ bill 6tr</p>
              </div>
            </div>

            {/* Chấm chuyển slide + chỉ số slide */}
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-semibold tracking-widest text-palace-gold/90">
                0{activeIndex + 1} / 0{HERO_SLIDES.length}
              </span>
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Chuyển đến ảnh ${idx + 1}`}
                    className={`rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-8 h-2.5 bg-palace-gold ring-2 ring-white/75'
                        : 'w-2.5 h-2.5 bg-white/60 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
