import { useEffect, useState } from 'react'
import { FiArrowUpRight, FiX, FiZoomIn } from 'react-icons/fi'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAppStore } from '../../context/useAppStore'
import { BRAND_INFO, type DecorConcept } from '../../data/mockData'

type DecorFilterKey = 'all' | 'girl' | 'boy' | 'birthday'

interface DecorShowcaseSectionProps {
  defaultLimit?: number
}

export default function DecorShowcaseSection({ defaultLimit = 8 }: DecorShowcaseSectionProps) {
  const { decorGallery, selectDecorForBooking } = useAppStore()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const initialParam = searchParams.get('type')
  const resolvedInitialFilter: DecorFilterKey =
    initialParam === 'girl' || initialParam === 'boy' || initialParam === 'birthday'
      ? initialParam
      : 'all'

  const [activeFilter, setActiveFilter] = useState<DecorFilterKey>(resolvedInitialFilter)
  const [showAll, setShowAll] = useState(false)
  const [lightboxItem, setLightboxItem] = useState<DecorConcept | null>(null)

  useEffect(() => {
    if (!lightboxItem) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxItem])

  const filtered = decorGallery.filter((item) =>
    activeFilter === 'all' ? true : item.categoryKey === activeFilter,
  )
  const visibleConcepts = showAll ? filtered : filtered.slice(0, defaultLimit)
  const remainingCount = Math.max(0, filtered.length - visibleConcepts.length)

  const filterTabs: { id: DecorFilterKey; label: string }[] = [
    { id: 'all', label: 'Tất cả' },
    { id: 'girl', label: 'Bé gái' },
    { id: 'boy', label: 'Bé trai' },
    { id: 'birthday', label: 'Sinh nhật' },
  ]

  const handleChooseDecor = (concept: DecorConcept) => {
    selectDecorForBooking(concept)
    navigate('/lien-he')
  }

  return (
    <section id="decor-0-dong" className="py-18 lg:py-22 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Header chuẩn Ảnh 2: Eyebrow + Serif H2 trái | Segmented Filter Pill phải */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
              BỘ SƯU TẬP DECOR 0 ĐỒNG
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-[42px] leading-tight font-medium text-palace-green">
              Chọn concept, in tên bé miễn phí
            </h2>
          </div>

          {/* Thanh lọc dạng viên thuốc gọn chuẩn Ảnh 2 */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-[#F4F2EC] border border-stone-200/80 self-start lg:self-auto">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(tab.id)
                    setShowAll(false)
                  }}
                  className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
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

        {/* Lưới 4 cột mẫu Decor thực tế kèm giá niêm yết & badge Bé gái / Bé trai */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleConcepts.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col rounded-2xl border border-stone-200/80 bg-white overflow-hidden shadow-xs hover:shadow-lg hover:border-palace-emerald/45 transition-all"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="relative overflow-hidden aspect-[4/3.6] bg-editorial-cream cursor-zoom-in text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-palace-dark/80 backdrop-blur-xs text-palace-gold text-[10.5px] font-bold">
                  {item.code}
                </span>
                <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <FiZoomIn className="w-4 h-4" />
                </span>
              </button>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-[14px] text-stone-900 group-hover:text-palace-emerald transition-colors leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold shrink-0 ${
                        item.badgeText === 'Bé gái'
                          ? 'bg-pink-50 text-pink-700'
                          : item.badgeText === 'Bé trai'
                            ? 'bg-emerald-50 text-palace-emerald'
                            : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {item.badgeText}
                    </span>
                  </div>

                  {/* Hiển thị minh bạch giá trị mẫu & mức ưu đãi 0đ */}
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs">
                    <span className="font-bold text-palace-emerald">{item.promoPriceLabel}</span>
                    <span className="text-[11px] text-stone-400 line-through">
                      {item.listPrice}
                    </span>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-stone-500 truncate">
                    Phòng: {item.recommendedRooms}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleChooseDecor(item)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-palace-green hover:text-palace-emerald shrink-0 cursor-pointer"
                  >
                    <span>Chọn mẫu</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 2 nút hành động căn giữa chuẩn Ảnh 2 */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href={`https://zalo.me/${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="px-7 py-3 rounded-full bg-palace-green hover:bg-palace-emerald text-palace-gold hover:text-white text-xs sm:text-sm font-bold shadow-md transition-colors"
          >
            Gửi tôi mẫu này qua Zalo
          </a>
          {filtered.length > defaultLimit && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="px-7 py-3 rounded-full bg-white border border-stone-300 hover:border-palace-green text-stone-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              {showAll ? 'Thu gọn bớt mẫu' : `Xem thêm ${remainingCount} mẫu`}
            </button>
          )}
        </div>
      </div>

      {/* Lightbox xem chi tiết mẫu Decor */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-6">
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Đóng ảnh mẫu Decor"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <FiX className="w-5 h-5" />
          </button>

          <img
            src={lightboxItem.image}
            alt={lightboxItem.title}
            className="max-h-[72vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
          />

          <div className="mt-4 max-w-xl text-center space-y-2">
            <p className="text-xs font-bold text-palace-gold">
              {lightboxItem.code} · Giá trị mẫu {lightboxItem.listPrice} →{' '}
              {lightboxItem.promoPriceLabel}
            </p>
            <p className="text-sm sm:text-base font-semibold text-white">{lightboxItem.title}</p>
            <p className="text-xs text-stone-300">{lightboxItem.subtitle}</p>
            <button
              type="button"
              onClick={() => {
                const chosen = lightboxItem
                setLightboxItem(null)
                handleChooseDecor(chosen)
              }}
              className="mt-1 px-6 py-2.5 rounded-full bg-palace-gold hover:bg-[#e1bd48] text-palace-dark text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              Chọn mẫu {lightboxItem.code} &amp; điền vào form đặt tiệc
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
