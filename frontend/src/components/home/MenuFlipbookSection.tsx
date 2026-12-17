import { useState } from 'react'
import { FiChevronDown, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { BRAND_INFO, MENU_CATEGORIES } from '../../data/mockData'

interface MenuFlipbookSectionProps {
  showFullPageLink?: boolean
}

export default function MenuFlipbookSection({ showFullPageLink = false }: MenuFlipbookSectionProps) {
  const [activeTabId, setActiveTabId] = useState(MENU_CATEGORIES[0].id)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const activeIndex = Math.max(
    0,
    MENU_CATEGORIES.findIndex((cat) => cat.id === activeTabId),
  )
  const activeCategory = MENU_CATEGORIES[activeIndex] ?? MENU_CATEGORIES[0]

  const handleSelectTab = (id: string) => {
    setActiveTabId(id)
    setMobileMenuOpen(false)
  }

  const handlePrevCategory = () => {
    const prevIdx = (activeIndex - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length
    setActiveTabId(MENU_CATEGORIES[prevIdx].id)
  }

  const handleNextCategory = () => {
    const nextIdx = (activeIndex + 1) % MENU_CATEGORIES.length
    setActiveTabId(MENU_CATEGORIES[nextIdx].id)
  }

  return (
    <section
      id="thuc-don"
      className="relative py-20 lg:py-24 bg-[#072017] text-white overflow-hidden"
    >
      {/* Nền texture đá xanh ngọc đậm + ảnh món ăn trang trí 2 bên giống bố cục Poseidon nhưng mang sắc màu Lưu Gia */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(21,93,66,0.45)_0%,_rgba(7,32,23,0.92)_58%,_rgba(4,20,14,1)_100%)]"
      />
      <div
        aria-hidden="true"
        className="hidden xl:block pointer-events-none absolute -left-24 top-16 w-[320px] h-[360px] rounded-full overflow-hidden opacity-25 blur-[0.5px]"
      >
        <img
          src="/photos/spaces/food-seafood-1.webp"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#072017]/50 to-[#072017]" />
      </div>
      <div
        aria-hidden="true"
        className="hidden xl:block pointer-events-none absolute -right-24 top-36 w-[320px] h-[360px] rounded-full overflow-hidden opacity-25 blur-[0.5px]"
      >
        <img
          src="/photos/spaces/food-seafood-2.webp"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#072017]/50 to-[#072017]" />
      </div>

      <div className="relative z-10 max-w-[1170px] mx-auto px-5 sm:px-6 lg:px-8">
        {/* 1. Tiêu đề thương hiệu căn giữa chuẩn bố cục Poseidon theo màu Xanh Ngọc & Vàng Gold Lưu Gia */}
        <div className="text-center space-y-2.5">
          <p className="font-serif text-3xl sm:text-5xl font-bold tracking-[0.16em] uppercase text-palace-gold">
            LƯU GIA PALACE
          </p>
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-[1px] w-10 sm:w-20 bg-palace-gold/55" />
            <h2 className="text-xs sm:text-base font-medium tracking-[0.26em] uppercase text-stone-100">
              THỰC ĐƠN ĐẶC SẢN HẢI PHÒNG
            </h2>
            <span className="h-[1px] w-10 sm:w-20 bg-palace-gold/55" />
          </div>
          <p className="text-xs sm:text-sm text-stone-300 max-w-3xl mx-auto pt-1">
            Chế biến nóng trực tiếp tại bếp ·{' '}
            <span className="text-palace-gold font-medium">{BRAND_INFO.promos.corkageRule}</span>
          </p>
        </div>

        {/* 2. Thanh Tab chuyển danh mục ngang (Desktop) + Dropdown chọn danh mục gọn (Mobile) */}
        <div className="mt-8 sm:mt-10">
          {/* Desktop / Tablet horizontal tabs */}
          <div
            role="tablist"
            aria-label="Danh mục thực đơn Lưu Gia Palace"
            className="hidden md:flex flex-wrap items-center justify-center gap-2"
          >
            {MENU_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategory.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectTab(cat.id)}
                  className={`px-4 py-2.5 rounded text-[13.5px] font-medium transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-palace-gold text-palace-dark border-palace-gold font-bold shadow-[0_6px_20px_-4px_rgba(212,175,55,0.45)]'
                      : 'bg-[#0b2a1f]/75 text-stone-200 border-white/25 hover:border-palace-gold/75 hover:text-palace-gold'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          {/* Mobile responsive category switcher (giống uk-tab-responsive của Poseidon + nút lướt trái/phải) */}
          <div className="md:hidden relative max-w-sm mx-auto">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevCategory}
                aria-label="Danh mục trước"
                className="w-10 h-11 rounded bg-[#0b2a1f] border border-white/25 text-stone-200 hover:border-palace-gold flex items-center justify-center shrink-0 cursor-pointer"
              >
                <FiChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-expanded={mobileMenuOpen}
                className="flex-1 h-11 px-4 rounded bg-palace-gold text-palace-dark text-sm font-bold flex items-center justify-between cursor-pointer shadow-md"
              >
                <span className="truncate">{activeCategory.label}</span>
                <FiChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${
                    mobileMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={handleNextCategory}
                aria-label="Danh mục tiếp theo"
                className="w-10 h-11 rounded bg-[#0b2a1f] border border-white/25 text-stone-200 hover:border-palace-gold flex items-center justify-center shrink-0 cursor-pointer"
              >
                <FiChevronRight className="w-4 h-4" />
              </button>
            </div>

            {mobileMenuOpen && (
              <div className="absolute left-0 right-0 top-13 z-30 rounded-lg bg-[#0b2a1f] border border-palace-gold/40 shadow-2xl overflow-hidden divide-y divide-white/10">
                {MENU_CATEGORIES.map((cat) => {
                  const isActive = cat.id === activeCategory.id
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectTab(cat.id)}
                      className={`w-full px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-palace-gold/15 text-palace-gold font-semibold'
                          : 'text-stone-200 hover:bg-white/5'
                      }`}
                    >
                      {cat.label}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* 3. Khu vực danh sách món chuyển đổi theo Tab (KHÔNG hiển thị giá — Sale báo giá trực tiếp) */}
        <div key={activeCategory.id} className="mt-9 sm:mt-11 space-y-10">
          {activeCategory.groups.map((group) => {
            const isSingleColumn = group.columns.length === 1
            return (
              <div key={group.title} className="space-y-4">
                <h3 className="text-center font-serif text-xl sm:text-[26px] font-semibold tracking-[0.1em] uppercase text-white">
                  {group.title}
                </h3>

                <div
                  className={
                    isSingleColumn
                      ? 'max-w-[690px] mx-auto'
                      : 'grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7'
                  }
                >
                  {group.columns.map((columnDishes, colIdx) => (
                    <div
                      key={`${group.title}-col-${colIdx}`}
                      className="rounded-lg bg-[#04150f]/65 backdrop-blur-xs border border-palace-gold/20 px-6 sm:px-8 py-6 sm:py-7 shadow-xl"
                    >
                      <ul className="space-y-3.5">
                        {columnDishes.map((dish) => (
                          <li key={dish.name} className="leading-snug">
                            <p className="text-sm sm:text-[15.5px] font-normal text-stone-100">
                              {dish.name}
                            </p>
                            {dish.note && (
                              <p className="mt-0.5 text-xs text-palace-gold/80 italic">
                                ({dish.note})
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* 4. Nút CTA căn giữa dưới danh sách món chuẩn bố cục Poseidon */}
        <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/lien-he"
            className="px-7 py-3 rounded bg-palace-gold hover:bg-[#e1bd48] text-palace-dark text-xs sm:text-sm font-bold tracking-wider uppercase shadow-lg transition-colors"
          >
            Đặt bàn &amp; Nhận báo giá thực đơn
          </Link>
          <a
            href={`https://zalo.me/${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded bg-[#0b2a1f]/80 hover:bg-palace-emerald border border-palace-gold/45 text-palace-gold hover:text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            Nhắn Zalo nhận tư vấn mâm tiệc
          </a>
          {showFullPageLink && (
            <Link
              to="/thuc-don"
              className="px-5 py-3 rounded border border-white/25 hover:border-palace-gold text-stone-200 hover:text-palace-gold text-xs sm:text-sm font-medium transition-colors"
            >
              Xem trang Thực đơn chi tiết →
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
