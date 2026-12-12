import { useEffect, useState } from 'react'
import {
  FiChevronLeft,
  FiChevronRight,
  FiGrid,
  FiMaximize2,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from 'react-icons/fi'
import { useAppStore } from '../../context/useAppStore'
import { BRAND_INFO } from '../../data/mockData'

export default function MenuFlipbookSection() {
  const { menuPages } = useAppStore()
  const [spreadIndex, setSpreadIndex] = useState(0)
  const [isGridModalOpen, setIsGridModalOpen] = useState(false)
  const [zoomPageIndex, setZoomPageIndex] = useState<number | null>(null)
  const [isZoomMagnified, setIsZoomMagnified] = useState(false)

  const totalSpreads = Math.max(1, Math.ceil(menuPages.length / 2))
  const safeSpread = Math.min(spreadIndex, totalSpreads - 1)
  const leftIdx = safeSpread * 2
  const rightIdx = leftIdx + 1
  const leftPage = menuPages[leftIdx] ?? menuPages[0]
  const rightPage = menuPages[rightIdx] ?? null

  useEffect(() => {
    if (zoomPageIndex === null && !isGridModalOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomPageIndex(null)
        setIsGridModalOpen(false)
        setIsZoomMagnified(false)
      }
      if (zoomPageIndex !== null) {
        if (e.key === 'ArrowRight') {
          setZoomPageIndex((prev) => (prev === null ? 0 : (prev + 1) % menuPages.length))
        }
        if (e.key === 'ArrowLeft') {
          setZoomPageIndex((prev) =>
            prev === null ? 0 : (prev - 1 + menuPages.length) % menuPages.length,
          )
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [zoomPageIndex, isGridModalOpen, menuPages.length])

  const handlePrevSpread = () => {
    setSpreadIndex((prev) => (prev - 1 + totalSpreads) % totalSpreads)
  }

  const handleNextSpread = () => {
    setSpreadIndex((prev) => (prev + 1) % totalSpreads)
  }

  const handleSelectPageFromGrid = (pageIdx: number) => {
    setSpreadIndex(Math.floor(pageIdx / 2))
    setIsGridModalOpen(false)
  }

  return (
    <section id="thuc-don" className="py-20 lg:py-24 bg-editorial-cream">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-col items-center">
        <p className="text-xs font-medium tracking-[0.22em] uppercase text-palace-emerald">
          [ CULINARY ]
        </p>
        <h2 className="mt-2.5 font-serif text-3xl sm:text-[42px] font-medium text-stone-900 text-center">
          Thực đơn Lưu Gia Palace
        </h2>
        <p className="mt-3 max-w-2xl text-center text-sm sm:text-[15px] text-stone-600">
          Lật xem trực tiếp bộ thực đơn hải sản tươi sống &amp; đặc sản ({menuPages.length} trang
          mẫu trong bộ {BRAND_INFO.totalMenuPages} trang) · Đặc biệt:{' '}
          <strong>{BRAND_INFO.promos.corkageRule}</strong>
        </p>

        {/* Bàn đọc Flipbook mở đôi 2 trang */}
        <div className="mt-10 w-full flex items-center justify-center gap-3 sm:gap-7">
          <button
            type="button"
            onClick={handlePrevSpread}
            aria-label="Trang thực đơn trước"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white border border-stone-200 shadow-md flex items-center justify-center text-stone-700 hover:border-palace-emerald hover:text-palace-emerald transition-colors shrink-0 cursor-pointer"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>

          <div className="bg-palace-dark p-2.5 sm:p-4 rounded-2xl shadow-2xl border border-palace-gold/35 grid grid-cols-1 md:grid-cols-2 gap-2.5 max-w-[920px] w-full">
            <button
              type="button"
              onClick={() => setZoomPageIndex(leftIdx)}
              className="relative overflow-hidden rounded-lg bg-[#FAF8F4] aspect-[3/4.2] flex items-center justify-center group cursor-zoom-in"
            >
              <img
                src={leftPage.image}
                alt={leftPage.title}
                className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
              />
              <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-palace-dark/85 text-palace-gold text-[11px] font-semibold">
                Trang {leftPage.pageNumber}
              </span>
              <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-palace-dark/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <FiZoomIn className="w-4 h-4" />
              </span>
            </button>

            {rightPage ? (
              <button
                type="button"
                onClick={() => setZoomPageIndex(rightIdx)}
                className="hidden md:flex relative overflow-hidden rounded-lg bg-[#FAF8F4] aspect-[3/4.2] items-center justify-center group cursor-zoom-in"
              >
                <img
                  src={rightPage.image}
                  alt={rightPage.title}
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-palace-dark/85 text-palace-gold text-[11px] font-semibold">
                  Trang {rightPage.pageNumber}
                </span>
                <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-palace-dark/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <FiZoomIn className="w-4 h-4" />
                </span>
              </button>
            ) : (
              <div className="hidden md:flex rounded-lg bg-palace-green/30 border border-palace-gold/20 items-center justify-center p-6 text-center text-palace-gold/80 font-serif text-xl">
                Liên hệ Zalo để nhận trọn bộ {BRAND_INFO.totalMenuPages} trang thực đơn mới nhất
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleNextSpread}
            aria-label="Trang thực đơn tiếp theo"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-palace-emerald shadow-md flex items-center justify-center text-white hover:bg-palace-green transition-colors shrink-0 cursor-pointer"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Chú thích tên mục trang đang mở */}
        <p className="mt-4 text-xs sm:text-[13px] text-stone-500 text-center">
          Đang xem: <strong className="text-stone-800">{leftPage.title}</strong>
          {rightPage && (
            <span className="hidden md:inline">
              {' '}
              &amp; <strong className="text-stone-800">{rightPage.title}</strong>
            </span>
          )}
        </p>

        {/* Thanh công cụ nổi bên dưới Flipbook */}
        <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-4 sm:gap-7 px-6 py-3 rounded-full bg-white shadow-lg border border-stone-200/80 text-xs sm:text-[13px] text-stone-600">
          <span className="font-semibold text-palace-green">
            Trang {leftPage.pageNumber}
            {rightPage ? ` – ${rightPage.pageNumber}` : ''} / {menuPages.length}
          </span>
          <button
            type="button"
            onClick={() => setIsGridModalOpen(true)}
            className="inline-flex items-center gap-1.5 hover:text-palace-emerald transition-colors cursor-pointer"
          >
            <FiGrid className="w-4 h-4" />
            <span>Xem lưới thực đơn</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setZoomPageIndex(leftIdx)
              setIsZoomMagnified(true)
            }}
            className="inline-flex items-center gap-1.5 hover:text-palace-emerald transition-colors cursor-pointer"
          >
            <FiZoomIn className="w-4 h-4" />
            <span>Phóng to rõ chữ</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setZoomPageIndex(leftIdx)
              setIsZoomMagnified(false)
            }}
            className="inline-flex items-center gap-1.5 text-palace-emerald font-semibold hover:underline cursor-pointer"
          >
            <FiMaximize2 className="w-4 h-4" />
            <span>Toàn màn hình</span>
          </button>
        </div>
      </div>

      {/* Modal Xem lưới toàn bộ trang thực đơn */}
      {isGridModalOpen && (
        <div className="fixed inset-0 z-50 bg-palace-dark/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
          <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-palace-gold/40 overflow-hidden">
            <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-editorial-cream">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-palace-green">
                  Mục lục Thực đơn Lưu Gia Palace ({menuPages.length} trang mẫu)
                </h3>
                <p className="text-xs text-stone-500">
                  Bấm chọn trang bất kỳ để mở nhanh trên bàn đọc Flipbook
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsGridModalOpen(false)}
                aria-label="Đóng bảng chọn trang"
                className="p-2 rounded-lg text-stone-500 hover:bg-stone-200/70 cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {menuPages.map((page, idx) => {
                const isCurrent = idx === leftIdx || idx === rightIdx
                return (
                  <button
                    key={page.pageNumber}
                    type="button"
                    onClick={() => handleSelectPageFromGrid(idx)}
                    className={`group flex flex-col text-left rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-[#FAF8F4] ${
                      isCurrent
                        ? 'border-palace-emerald ring-2 ring-palace-emerald/20'
                        : 'border-stone-200 hover:border-palace-gold'
                    }`}
                  >
                    <div className="w-full aspect-[3/4] overflow-hidden shrink-0">
                      <img
                        src={page.image}
                        alt={page.title}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="w-full p-2.5 bg-white border-t border-stone-100 shrink-0">
                      <p className="text-xs font-semibold text-palace-green leading-snug">
                        Trang {page.pageNumber}
                      </p>
                      <p className="text-[11px] text-stone-500 truncate leading-snug">
                        {page.title}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Modal Phóng to rõ chữ / Toàn màn hình */}
      {zoomPageIndex !== null && menuPages[zoomPageIndex] && (
        <div className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex flex-col items-center justify-center p-4">
          <div className="absolute top-4 inset-x-4 flex items-center justify-between max-w-5xl mx-auto">
            <span className="px-3.5 py-1.5 rounded-full bg-white/12 text-palace-gold text-xs font-semibold">
              Trang {menuPages[zoomPageIndex].pageNumber} / {menuPages.length} ·{' '}
              {menuPages[zoomPageIndex].title}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsZoomMagnified((v) => !v)}
                className="px-3.5 py-2 rounded-full bg-white/15 hover:bg-palace-emerald text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                {isZoomMagnified ? (
                  <>
                    <FiZoomOut className="w-4 h-4" />
                    <span>Thu vừa khung</span>
                  </>
                ) : (
                  <>
                    <FiZoomIn className="w-4 h-4" />
                    <span>Phóng to 1.5x</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoomPageIndex(null)
                  setIsZoomMagnified(false)
                }}
                aria-label="Đóng chế độ phóng to"
                className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setZoomPageIndex((zoomPageIndex - 1 + menuPages.length) % menuPages.length)
            }
            aria-label="Trang trước"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-palace-emerald text-white flex items-center justify-center cursor-pointer"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-h-[82vh] max-w-[92vw] overflow-auto rounded-xl">
            <img
              src={menuPages[zoomPageIndex].image}
              alt={menuPages[zoomPageIndex].title}
              className={`rounded-lg object-contain shadow-2xl transition-all duration-300 ${
                isZoomMagnified ? 'w-[1100px] max-w-none' : 'max-h-[80vh] max-w-[88vw]'
              }`}
            />
          </div>

          <button
            type="button"
            onClick={() => setZoomPageIndex((zoomPageIndex + 1) % menuPages.length)}
            aria-label="Trang tiếp theo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-palace-emerald text-white flex items-center justify-center cursor-pointer"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  )
}
