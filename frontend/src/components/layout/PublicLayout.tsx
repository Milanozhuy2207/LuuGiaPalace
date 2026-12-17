import { useEffect, useState } from 'react'
import {
  FiChevronRight,
  FiMenu,
  FiPhoneCall,
  FiX,
} from 'react-icons/fi'
import { LuCrown } from 'react-icons/lu'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { BRAND_INFO } from '../../data/mockData'
import { trackClickContactChannel } from '../../utils/analytics'

const HEADER_NAV_ITEMS = [
  { to: '/gioi-thieu', label: 'Giới thiệu' },
  { to: '/uu-dai', label: 'Ưu đãi' },
  { to: '/he-thong-phong', label: 'Phòng tiệc' },
  { to: '/thuc-don', label: 'Thực đơn' },
  { to: '/khach-hang', label: 'Đánh giá' },
]

export default function PublicLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isTypingInput, setIsTypingInput] = useState(false)
  const [isOverlappingForm, setIsOverlappingForm] = useState(false)

  useEffect(() => {
    const checkScrollAndFormOverlap = () => {
      setIsScrolled(window.scrollY > 18)
      if (window.innerWidth >= 1024) {
        setIsOverlappingForm(false)
        return
      }
      // Vùng nút nổi trên mobile nằm ở top-24 (y ≈ 88px..196px); nếu bất kỳ <form> nào đi qua vùng này thì tạm ẩn để không đè ô nhập
      const dockTop = 84
      const dockBottom = 200
      const forms = document.querySelectorAll('form')
      let overlaps = false
      for (const f of forms) {
        const rect = f.getBoundingClientRect()
        if (rect.height > 0 && rect.bottom >= dockTop && rect.top <= dockBottom) {
          overlaps = true
          break
        }
      }
      setIsOverlappingForm(overlaps)
    }

    checkScrollAndFormOverlap()
    window.addEventListener('scroll', checkScrollAndFormOverlap, { passive: true })
    window.addEventListener('resize', checkScrollAndFormOverlap, { passive: true })
    return () => {
      window.removeEventListener('scroll', checkScrollAndFormOverlap)
      window.removeEventListener('resize', checkScrollAndFormOverlap)
    }
  }, [])

  // Ẩn cụm nút Zalo/Gọi nổi khi đang gõ vào ô nhập liệu trên điện thoại để không che form
  useEffect(() => {
    const isFormField = (el: EventTarget | null) =>
      el instanceof HTMLInputElement ||
      el instanceof HTMLTextAreaElement ||
      el instanceof HTMLSelectElement

    const onFocusIn = (e: FocusEvent) => {
      if (isFormField(e.target)) setIsTypingInput(true)
    }
    const onFocusOut = () => {
      window.setTimeout(() => {
        setIsTypingInput(isFormField(document.activeElement))
      }, 120)
    }
    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('focusout', onFocusOut)
    return () => {
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('focusout', onFocusOut)
    }
  }, [])

  useEffect(() => {
    if (!isMobileMenuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isMobileMenuOpen])

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'text-palace-gold font-semibold transition-colors'
      : 'text-stone-200 hover:text-palace-gold transition-colors'

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900">
      {/* 1. STICKY HEADER XANH NGỌC ĐẬM & VÀNG GOLD — CHUẨN ẢNH MẪU (Giới thiệu đầu tiên) */}
      <header
        className={`sticky top-0 z-50 bg-[#062119]/96 backdrop-blur-md border-b transition-shadow duration-300 ${
          isScrolled
            ? 'border-palace-gold/30 shadow-[0_8px_28px_-8px_rgba(0,0,0,0.45)]'
            : 'border-white/10'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 h-[76px] flex items-center justify-between gap-3 lg:gap-4">
          {/* Logo bên trái */}
          <Link to="/" className="flex flex-col items-start group shrink-0">
            <span className="font-serif text-xl sm:text-[22px] xl:text-[23px] font-semibold tracking-wider text-palace-gold whitespace-nowrap leading-none">
              LƯU GIA PALACE
            </span>
            <span className="mt-1 text-[9px] xl:text-[9.5px] tracking-[0.2em] xl:tracking-[0.22em] uppercase text-stone-300 font-medium whitespace-nowrap">
              TIỆC THÔI NÔI · SINH NHẬT BÉ
            </span>
          </Link>

          {/* Menu ngang phẳng luôn hiển thị trên mọi màn hình Laptop (lg: 1024px+): Giới thiệu · Ưu đãi · Phòng tiệc · Thực đơn · Đánh giá */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] xl:text-[13.5px] font-medium whitespace-nowrap">
            {HEADER_NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Hotline + CTA Gold bên phải (luôn hiển thị từ lg: 1024px+) */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
            <a
              href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
              className="text-[13px] xl:text-[13.5px] font-semibold text-stone-100 hover:text-palace-gold transition-colors whitespace-nowrap"
            >
              {BRAND_INFO.hotlinePrimary}
            </a>
            <Link
              to="/lien-he"
              className="px-4 xl:px-5 py-2.5 rounded-full bg-palace-gold hover:bg-[#e1bd48] text-palace-dark font-bold text-[11.5px] xl:text-xs tracking-wide uppercase transition-colors shadow-md whitespace-nowrap"
            >
              Đặt bàn ngay
            </Link>
          </div>

          {/* Mobile / Tablet controls (< lg: dưới 1024px) */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <Link
              to="/lien-he"
              className="px-3.5 py-2 rounded-full bg-palace-gold text-palace-dark text-[11px] font-bold uppercase tracking-wide whitespace-nowrap shrink-0"
            >
              Đặt bàn
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label="Mở menu điều hướng"
              aria-expanded={isMobileMenuOpen}
              className="p-2 rounded-lg border border-white/20 text-white hover:bg-white/10 cursor-pointer"
            >
              {isMobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* 1B. MOBILE NAVIGATION DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Đóng nền menu"
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute inset-0 bg-palace-dark/70 backdrop-blur-xs cursor-default"
          />
          <aside className="absolute right-0 top-0 bottom-0 w-[86%] max-w-sm bg-white shadow-2xl flex flex-col justify-between p-6">
            <div className="flex flex-col min-h-0 flex-1 space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-stone-200">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2"
                >
                  <LuCrown className="w-5 h-5 text-palace-gold" />
                  <span className="font-serif text-lg font-semibold text-palace-green">
                    LƯU GIA PALACE
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Đóng menu"
                  className="p-2 rounded-lg text-stone-500 hover:bg-stone-100 cursor-pointer"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col divide-y divide-stone-100 overflow-y-auto pr-1">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-3.5 flex items-center justify-between text-sm font-medium text-stone-800 hover:text-palace-emerald"
                >
                  <span>Trang chủ</span>
                  <FiChevronRight className="w-4 h-4 text-stone-400" />
                </Link>

                {HEADER_NAV_ITEMS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="py-3.5 flex items-center justify-between text-sm font-medium text-stone-800 hover:text-palace-emerald"
                  >
                    <span>{item.label}</span>
                    <FiChevronRight className="w-4 h-4 text-stone-400" />
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-stone-200">
              <a
                href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
                className="w-full py-3 rounded-lg bg-editorial-cream border border-palace-gold/50 text-palace-green text-sm font-semibold flex items-center justify-center gap-2"
              >
                <FiPhoneCall className="w-4 h-4 text-palace-emerald" />
                <span>Hotline: {BRAND_INFO.hotlinePrimary}</span>
              </a>
              <Link
                to="/lien-he"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3 rounded-lg bg-palace-green text-palace-gold text-sm font-bold flex items-center justify-center"
              >
                Đặt bàn tiệc cho bé ngay
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* 2. VÙNG NỘI DUNG TRANG */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* 3. FOOTER */}
      <footer className="bg-[#04140F] text-stone-300 pt-14 pb-36 lg:pb-14 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            {/* Cột 1: KẾT NỐI */}
            <div className="space-y-3.5">
              <h3 className="font-serif text-xl font-semibold tracking-wider text-palace-gold">
                LƯU GIA PALACE
              </h3>
              <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                {BRAND_INFO.address}
                <br />
                Giờ mở cửa: {BRAND_INFO.openHours}
              </p>
              <a
                href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
                className="block font-serif text-3xl font-medium text-palace-gold hover:text-amber-300 transition-colors"
              >
                {BRAND_INFO.hotlinePrimary}
              </a>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-white/8 hover:bg-palace-emerald text-white text-xs font-medium transition-colors"
                >
                  Facebook Lưu Gia Palace
                </a>
                <a
                  href={BRAND_INFO.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-white/8 hover:bg-palace-emerald text-white text-xs font-medium transition-colors"
                >
                  Google Maps
                </a>
              </div>
            </div>

            {/* Cột 2: MỤC LỤC TIỆC CHO BÉ (Sinh nhật bé trai & Sinh nhật bé gái) */}
            <div className="space-y-3.5">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-palace-emerald">
                TIỆC SINH NHẬT &amp; THÔI NÔI
              </h3>
              <ul className="space-y-2.5 text-sm text-stone-400">
                <li>
                  <Link
                    to="/decor-0-dong?type=boy"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-gold shrink-0" />
                    <span>Sinh nhật bé trai</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/decor-0-dong?type=girl"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-gold shrink-0" />
                    <span>Sinh nhật bé gái</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/uu-dai"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Ưu đãi đặc quyền không phụ phí</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/he-thong-phong"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>6 Phòng VIP &amp; 4 Hội trường (Tầng 1 &amp; 5–7)</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/thuc-don"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Thực đơn {BRAND_INFO.totalMenuPages} trang hải sản</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Cột 3: 3 ƯU ĐÃI & CỔNG NỘI BỘ */}
            <div className="space-y-3.5">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-palace-emerald">
                ƯU ĐÃI KHÔNG PHỤ PHÍ
              </h3>
              <ul className="space-y-2.5 text-sm text-stone-400">
                <li className="flex items-start gap-1.5">
                  <FiChevronRight className="w-3.5 h-3.5 text-palace-gold shrink-0 mt-1" />
                  <span>{BRAND_INFO.promos.freeDecorRule}</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <FiChevronRight className="w-3.5 h-3.5 text-palace-gold shrink-0 mt-1" />
                  <span>{BRAND_INFO.promos.clownRule}</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <FiChevronRight className="w-3.5 h-3.5 text-palace-gold shrink-0 mt-1" />
                  <span>{BRAND_INFO.promos.corkageRule}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
            <p className="font-serif text-sm text-palace-gold tracking-wider">LƯU GIA PALACE</p>
            <p>Nhà hàng &amp; trung tâm tiệc thôi nôi, sinh nhật bé — 35 Nguyễn Đức Cảnh, Hải Phòng</p>
            <div className="flex items-center gap-4">
              <Link
                to="/chinh-sach-bao-mat"
                className="hover:text-palace-gold transition-colors underline underline-offset-4"
              >
                Chính sách bảo mật
              </Link>
              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-palace-gold transition-colors"
              >
                Facebook Lưu Gia Palace
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* 4. CỤM 2 NÚT TRÒN NỔI BÊN PHẢI (Trên Mobile đẩy lên cao top-24, thu gọn 40px và tự ẩn khi đi qua/nhập Form; trên Desktop cố định góc dưới phải) */}
      <div
        className={`fixed top-24 right-2.5 lg:top-auto lg:bottom-8 lg:right-6 z-40 flex flex-col items-center gap-2 lg:gap-2.5 transition-all duration-200 ${
          isTypingInput || isOverlappingForm
            ? 'opacity-0 pointer-events-none scale-90 lg:opacity-100 lg:pointer-events-auto lg:scale-100'
            : 'opacity-100 scale-100'
        }`}
      >
        <a
          href={`https://zalo.me/${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackClickContactChannel('zalo', 'floating_dock')}
          aria-label="Chat Zalo Lưu Gia Palace"
          className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-[#0B66FF] hover:bg-[#0953D4] text-white shadow-xl flex items-center justify-center text-[10px] lg:text-[11px] font-bold tracking-tight transition-transform hover:scale-105"
        >
          Zalo
        </a>
        <a
          href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
          onClick={() => trackClickContactChannel('hotline', 'floating_dock')}
          aria-label="Gọi Hotline Lưu Gia Palace"
          className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-palace-coral hover:bg-[#d65342] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
        >
          <FiPhoneCall className="w-4 h-4 lg:w-5 lg:h-5" />
        </a>
      </div>
    </div>
  )
}
