import { useEffect, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { HiStar } from 'react-icons/hi2'
import { MOCK_REVIEWS } from '../../data/mockData'

export default function FeedbackBannerSection() {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setActiveReviewIndex((prev) => (prev + 1) % MOCK_REVIEWS.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [isPaused])

  const review = MOCK_REVIEWS[activeReviewIndex]

  const handlePrev = () => {
    setActiveReviewIndex((prev) => (prev - 1 + MOCK_REVIEWS.length) % MOCK_REVIEWS.length)
  }

  const handleNext = () => {
    setActiveReviewIndex((prev) => (prev + 1) % MOCK_REVIEWS.length)
  }

  return (
    <section
      id="phan-hoi"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative py-20 lg:py-24 bg-palace-dark text-white overflow-hidden"
    >
      <img
        src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1920&q=80"
        alt="Khách hàng đánh giá Lưu Gia Palace"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-palace-dark/94 via-palace-dark/84 to-palace-dark/92" />

      <div className="relative max-w-[1100px] mx-auto px-6 lg:px-10 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.24em] uppercase text-palace-gold">
              [ FEEDBACK ]
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-[42px] font-medium text-white">
              Phản hồi khách hàng
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Đánh giá trước"
              className="w-10 h-10 rounded-full border border-white/25 hover:border-palace-gold hover:text-palace-gold text-white/85 flex items-center justify-center transition-colors cursor-pointer"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Đánh giá tiếp theo"
              className="w-10 h-10 rounded-full border border-white/25 hover:border-palace-gold hover:text-palace-gold text-white/85 flex items-center justify-center transition-colors cursor-pointer"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <blockquote className="font-serif italic text-xl sm:text-[27px] leading-relaxed text-stone-100 max-w-4xl min-h-[120px]">
          “{review.quote}”
        </blockquote>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <div className="flex items-center text-palace-gold">
            {Array.from({ length: review.rating }).map((_, i) => (
              <HiStar key={i} className="w-4 h-4" />
            ))}
          </div>
          <span className="text-sm font-semibold text-palace-gold">{review.author}</span>
          <span className="text-xs text-stone-400">· {review.context}</span>
        </div>

        <div className="pt-4 flex items-center gap-2">
          {MOCK_REVIEWS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveReviewIndex(idx)}
              aria-label={`Xem phản hồi ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === activeReviewIndex
                  ? 'w-8 bg-palace-gold'
                  : 'w-2.5 bg-white/35 hover:bg-white/65'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
