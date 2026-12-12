import { useEffect, useState } from 'react'
import { FiArrowUpRight, FiGift, FiX, FiZoomIn } from 'react-icons/fi'
import { LuPartyPopper } from 'react-icons/lu'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../../context/useAppStore'
import { BRAND_INFO, type DecorConcept } from '../../data/mockData'

type DecorFilterKey = 'all' | 'girl' | 'boy' | 'birthday'

export default function DecorShowcaseSection() {
  const { decorGallery, selectDecorForBooking } = useAppStore()
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState<DecorFilterKey>('all')
  const [showAll, setShowAll] = useState(true)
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
  const visibleConcepts = showAll ? filtered : filtered.slice(0, 4)

  const filterTabs: { id: DecorFilterKey; label: string }[] = [
    { id: 'all', label: `Tất cả (${decorGallery.length})` },
    {
      id: 'girl',
      label: `Thôi nôi bé gái (${decorGallery.filter((d) => d.categoryKey === 'girl').length})`,
    },
    {
      id: 'boy',
      label: `Thôi nôi bé trai (${decorGallery.filter((d) => d.categoryKey === 'boy').length})`,
    },
    {
      id: 'birthday',
      label: `Sinh nhật & Tông Hàn (${decorGallery.filter((d) => d.categoryKey === 'birthday').length})`,
    },
  ]

  const handleChooseDecor = (concept: DecorConcept) => {
    selectDecorForBooking(concept)
    navigate('/lien-he')
  }

  return (
    <section id="decor-0-dong" className="py-20 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Header 2 cột */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-palace-emerald">
              [ DECOR 0 ĐỒNG · TẶNG CHÚ HỀ ]
            </p>
            <h2 className="mt-2.5 font-serif text-3xl sm:text-[42px] font-medium text-stone-900">
              Hình ảnh trang trí tiệc thực tế tại Lưu Gia Palace
            </h2>
          </div>

          <div className="rounded-xl bg-editorial-cream px-5 py-3.5 border border-palace-gold/40 text-xs sm:text-[13px] font-semibold text-amber-900 space-y-1.5">
            <p className="flex items-center gap-2">
              <FiGift className="w-4 h-4 text-palace-emerald shrink-0" />
              <span>{BRAND_INFO.promos.freeDecorRule}</span>
            </p>
            <p className="flex items-center gap-2">
              <LuPartyPopper className="w-4 h-4 text-palace-gold shrink-0" />
              <span>{BRAND_INFO.promos.clownRule}</span>
            </p>
          </div>
        </div>

        {/* Bộ lọc chủ đề Decor */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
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
                  className={`px-4 py-2 rounded-full text-xs sm:text-[13px] transition-all cursor-pointer ${
                    isActive
                      ? 'bg-palace-emerald text-white font-semibold shadow-sm'
                      : 'bg-editorial-gray text-stone-600 border border-stone-200 hover:border-palace-emerald'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
          <span className="text-xs text-stone-500">
            Đang hiển thị {visibleConcepts.length} / {filtered.length} mẫu thực tế
          </span>
        </div>

        {/* Lưới mẫu Decor thực tế */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleConcepts.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col rounded-2xl border border-stone-200/80 bg-white overflow-hidden shadow-xs hover:shadow-lg hover:border-palace-emerald/45 transition-all"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="relative overflow-hidden aspect-[4/3] bg-stone-100 cursor-zoom-in text-left"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-xs text-[11px] font-semibold text-palace-green shadow-xs">
                  {item.categoryLabel}
                </span>
                <span className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <FiZoomIn className="w-4 h-4" />
                </span>
              </button>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-[15px] text-stone-900 group-hover:text-palace-emerald transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-500">{item.subtitle}</p>
                </div>
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-stone-500 truncate">
                    Hợp: {item.recommendedRooms}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleChooseDecor(item)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-palace-emerald hover:text-palace-green shrink-0 cursor-pointer"
                  >
                    <span>Chọn mẫu</span>
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Nút xem thêm / thu gọn */}
        {filtered.length > 4 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="px-6 py-2.5 rounded-full bg-white border border-palace-emerald/45 text-palace-emerald hover:bg-palace-emerald hover:text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              {showAll
                ? 'Thu gọn bớt mẫu Decor'
                : `Xem toàn bộ ${filtered.length} mẫu Decor thực tế`}
            </button>
          </div>
        )}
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
            className="max-h-[76vh] max-w-[90vw] rounded-xl object-contain shadow-2xl"
          />

          <div className="mt-4 max-w-xl text-center space-y-2.5">
            <p className="text-sm sm:text-base font-semibold text-white">{lightboxItem.title}</p>
            <p className="text-xs text-stone-300">{lightboxItem.subtitle}</p>
            <button
              type="button"
              onClick={() => {
                const chosen = lightboxItem
                setLightboxItem(null)
                handleChooseDecor(chosen)
              }}
              className="px-5 py-2.5 rounded-lg bg-palace-emerald hover:bg-palace-green text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Chọn mẫu này &amp; điền vào form đặt lịch
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
