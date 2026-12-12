import { useEffect, useRef, useState } from 'react'
import {
  FiArrowRight,
  FiChevronDown,
  FiChevronRight,
  FiGift,
  FiLayers,
  FiMapPin,
  FiMenu,
  FiMessageCircle,
  FiPhoneCall,
  FiSend,
  FiStar,
  FiX,
} from 'react-icons/fi'
import { LuCrown, LuPartyPopper } from 'react-icons/lu'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { BRAND_INFO } from '../../data/mockData'

const EVENT_DROPDOWN_ITEMS = [
  {
    to: '/su-kien/thoi-noi-sinh-nhat',
    label: 'Thôi nôi & Sinh nhật',
    desc: 'Tiệc thôi nôi, sinh nhật bé & họp mặt gia đình trọn gói',
    icon: LuPartyPopper,
  },
  {
    to: '/su-kien/hoi-nghi',
    label: 'Tổ chức sự kiện & Hội nghị',
    desc: 'Gala Dinner, tất niên, tiệc công ty quy mô đến 300 khách',
    icon: FiStar,
  },
  {
    to: '/decor-0-dong',
    label: 'Decor 0 Đồng',
    desc: 'Tặng trọn gói trang trí (bill ≥ 6tr) & Chú hề (≥ 6 bàn)',
    icon: FiGift,
  },
  {
    to: '/he-thong-phong',
    label: 'Hệ thống 10 phòng',
    desc: '6 Phòng VIP (Tầng 1 & 6) · 4 Hội trường (Tầng 5 & 7)',
    icon: FiLayers,
  },
]

const MOBILE_TOP_LINKS = [
  { to: '/gioi-thieu', label: 'Giới thiệu' },
  { to: '/phong-vip', label: 'Phòng VIP' },
  { to: '/thuc-don', label: 'Thực đơn 27 trang' },
  { to: '/khach-hang', label: 'Khách hàng' },
  { to: '/lien-he', label: 'Đặt lịch xem phòng & Báo giá' },
]

export default function PublicLayout() {
  const { pathname } = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileEventsOpen, setIsMobileEventsOpen] = useState(true)
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const contactRef = useRef<HTMLDivElement>(null)

  const isEventGroupActive = EVENT_DROPDOWN_ITEMS.some((item) => pathname.startsWith(item.to))

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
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

  useEffect(() => {
    if (!isContactOpen) return
    const onPointerDown = (e: MouseEvent) => {
      if (contactRef.current && !contactRef.current.contains(e.target as Node)) {
        setIsContactOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsContactOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isContactOpen])

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'text-palace-emerald font-semibold transition-colors'
      : 'text-stone-700 hover:text-palace-emerald transition-colors'

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900">
      {/* 1. STICKY HEADER TRẮNG CHIA ĐÔI — LOGO ĐẶT CHÍNH TÂM */}
      <header
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b transition-shadow duration-300 ${
          isScrolled
            ? 'border-palace-emerald/25 shadow-[0_6px_24px_-8px_rgba(10,46,35,0.14)]'
            : 'border-palace-emerald/15'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-10 h-[84px] flex items-center justify-between xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-6">
          {/* Cánh trái (Desktop xl+): Giới thiệu · Sự kiện (Dropdown) · Phòng VIP */}
          <nav className="hidden xl:flex items-center gap-7 text-[13.5px] font-medium whitespace-nowrap">
            <NavLink to="/gioi-thieu" className={navLinkClass}>
              Giới thiệu
            </NavLink>

            {/* Dropdown Sự kiện — trỏ sang 4 trang riêng biệt */}
            <div className="relative group py-2">
              <button
                type="button"
                className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isEventGroupActive
                    ? 'text-palace-emerald font-semibold'
                    : 'text-stone-700 group-hover:text-palace-emerald'
                }`}
              >
                <span>Sự kiện</span>
                <FiChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-palace-emerald group-hover:rotate-180 transition-transform duration-200" />
              </button>

              <div className="absolute left-0 top-full pt-3 w-[356px] opacity-0 invisible translate-y-1.5 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-200 z-50">
                <div className="rounded-2xl bg-white shadow-2xl border border-palace-gold/35 overflow-hidden">
                  <div className="px-4 py-2.5 bg-editorial-cream border-b border-stone-200/80 flex items-center justify-between">
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-palace-emerald">
                      SỰ KIỆN &amp; KHÔNG GIAN
                    </span>
                    <span className="text-[10.5px] font-medium text-amber-800">
                      Tầng 1 &amp; 5 – 7
                    </span>
                  </div>

                  <div className="p-2 space-y-1">
                    {EVENT_DROPDOWN_ITEMS.map((item) => {
                      const Icon = item.icon
                      const isCurrent = pathname === item.to
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors group/item whitespace-normal ${
                            isCurrent ? 'bg-editorial-cream' : 'hover:bg-editorial-cream'
                          }`}
                        >
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                              isCurrent
                                ? 'bg-palace-emerald text-white'
                                : 'bg-palace-emerald/10 text-palace-emerald group-hover/item:bg-palace-emerald group-hover/item:text-white'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`text-[13px] font-semibold transition-colors ${
                                isCurrent
                                  ? 'text-palace-emerald'
                                  : 'text-stone-900 group-hover/item:text-palace-emerald'
                              }`}
                            >
                              {item.label}
                            </p>
                            <p className="mt-0.5 text-[11.5px] text-stone-500 leading-snug">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      )
                    })}
                  </div>

                  <Link
                    to="/lien-he"
                    className="px-4 py-2.5 bg-palace-dark text-palace-gold hover:bg-palace-green text-xs font-medium flex items-center justify-between transition-colors"
                  >
                    <span>Đặt lịch xem phòng &amp; nhận báo giá</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <NavLink to="/phong-vip" className={navLinkClass}>
              Phòng VIP
            </NavLink>
          </nav>

          {/* Logo Trung tâm */}
          <Link to="/" className="flex flex-col items-start xl:items-center group shrink-0 px-2">
            <div className="flex items-center gap-2">
              <LuCrown className="w-6 h-6 text-palace-gold shrink-0 group-hover:scale-105 transition-transform" />
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-palace-emerald whitespace-nowrap">
                LƯU GIA PALACE
              </span>
            </div>
            <span className="text-[10px] tracking-[0.24em] uppercase text-palace-gold font-medium">
              RESTAURANT · EVENT · VIP
            </span>
          </Link>

          {/* Cánh phải (Desktop xl+): Thực đơn · Khách hàng · Liên hệ ngay */}
          <div className="hidden xl:flex items-center justify-end gap-7 text-[13.5px] font-medium whitespace-nowrap">
            <NavLink to="/thuc-don" className={navLinkClass}>
              Thực đơn
            </NavLink>
            <NavLink to="/khach-hang" className={navLinkClass}>
              Khách hàng
            </NavLink>
            <Link
              to="/lien-he"
              className="px-5 py-2.5 rounded-lg bg-palace-emerald text-white font-medium text-[13.5px] hover:bg-palace-green transition-all shadow-sm hover:shadow-md"
            >
              Liên hệ ngay
            </Link>
          </div>

          {/* Nút Hamburger trên Mobile & Tablet (< xl) */}
          <div className="flex items-center gap-2.5 xl:hidden">
            <Link
              to="/lien-he"
              className="px-3.5 py-2 rounded-lg bg-palace-emerald text-white text-xs font-semibold shadow-xs"
            >
              Đặt lịch
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label="Mở menu điều hướng"
              aria-expanded={isMobileMenuOpen}
              className="p-2 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-50 cursor-pointer"
            >
              {isMobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* 1B. MOBILE NAVIGATION DRAWER */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <button
            type="button"
            aria-label="Đóng nền menu"
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute inset-0 bg-palace-dark/65 backdrop-blur-xs cursor-default"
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
                  <span className="font-serif text-lg font-semibold text-palace-emerald">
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

                {/* Accordion Sự kiện */}
                <div className="py-2.5">
                  <button
                    type="button"
                    onClick={() => setIsMobileEventsOpen((v) => !v)}
                    className="w-full py-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-palace-emerald cursor-pointer"
                  >
                    <span>Sự kiện &amp; Không gian</span>
                    <FiChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isMobileEventsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isMobileEventsOpen && (
                    <div className="mt-2 pl-3 border-l-2 border-palace-gold/50 flex flex-col gap-1">
                      {EVENT_DROPDOWN_ITEMS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="py-2 flex items-center justify-between text-sm font-medium text-stone-800 hover:text-palace-emerald"
                        >
                          <span>{item.label}</span>
                          <FiChevronRight className="w-4 h-4 text-stone-400" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {MOBILE_TOP_LINKS.map((item) => (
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
                className="w-full py-3 rounded-lg bg-palace-emerald text-white text-sm font-semibold flex items-center justify-center"
              >
                Đặt lịch xem phòng ngay
              </Link>
              <Link
                to="/admin/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-center text-xs font-medium text-stone-500 hover:text-palace-emerald pt-1"
              >
                Cổng đăng nhập nội bộ Sale &amp; Admin →
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* 2. VÙNG NỘI DUNG TRANG */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* 3. FOOTER 3 CỘT NỀN TỐI */}
      <footer className="bg-palace-dark text-stone-300 pt-16 pb-28 lg:pb-24 border-t border-palace-gold/20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
            {/* Cột 1: KẾT NỐI */}
            <div className="space-y-4">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-palace-emerald">
                KẾT NỐI VỚI LƯU GIA PALACE
              </h3>
              <p className="text-sm text-stone-400 leading-relaxed">
                Địa chỉ: {BRAND_INFO.address}
                <br />
                Giờ mở cửa: {BRAND_INFO.openHours}
              </p>
              <a
                href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
                className="block font-serif text-4xl font-medium text-palace-gold hover:text-amber-300 transition-colors"
              >
                {BRAND_INFO.hotlinePrimary}
              </a>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-md bg-white/10 hover:bg-palace-emerald text-white text-xs font-medium transition-colors"
                >
                  Facebook Fanpage
                </a>
                <a
                  href={BRAND_INFO.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-md bg-white/10 hover:bg-palace-emerald text-white text-xs font-medium transition-colors"
                >
                  Google Maps
                </a>
              </div>
            </div>

            {/* Cột 2: MỤC LỤC */}
            <div className="space-y-4">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-palace-emerald">
                MỤC LỤC SỰ KIỆN &amp; DỊCH VỤ
              </h3>
              <ul className="space-y-2.5 text-sm text-stone-400">
                <li>
                  <Link
                    to="/su-kien/thoi-noi-sinh-nhat"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Tiệc Thôi nôi &amp; Sinh nhật trọn gói</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/su-kien/hoi-nghi"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Tổ chức Sự kiện, Hội nghị &amp; Gala Dinner</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/phong-vip"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Hệ thống 6 Phòng VIP riêng tư (Tầng 1 &amp; 6)</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/he-thong-phong"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Hệ thống 10 không gian &amp; Đại sảnh</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/thuc-don"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Thực đơn {BRAND_INFO.totalMenuPages} trang hải sản &amp; đặc sản</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/decor-0-dong"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Bộ sưu tập mẫu trang trí Decor 0 Đồng</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Cột 3: ƯU ĐÃI & CỔNG NỘI BỘ */}
            <div className="space-y-4">
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-palace-emerald">
                ĐẶC QUYỀN &amp; QUẢN TRỊ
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
                <li className="pt-2">
                  <Link
                    to="/admin/login"
                    className="inline-flex items-center gap-1.5 text-palace-gold hover:underline font-medium"
                  >
                    <span>Cổng đăng nhập nội bộ Sale &amp; Admin</span>
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 lg:pr-36 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
            <p>© 2026 Lưu Gia Palace — Nhà Hàng &amp; Trung Tâm Hội Nghị Tiệc Cưới. All rights reserved.</p>
            <p>35 Nguyễn Đức Cảnh, Hải Phòng · Hotline: {BRAND_INFO.hotlinePrimary}</p>
          </div>
        </div>
      </footer>

      {/* 4. NÚT NỔI "LIÊN HỆ" CLICK-TOGGLE + POPOVER 4 KÊNH */}
      <div ref={contactRef} className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40">
        {isContactOpen && (
          <div className="mb-3 w-72 rounded-2xl bg-white shadow-2xl border border-palace-gold/40 p-3 space-y-1.5">
            <div className="px-2.5 py-1 flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                Kết nối nhanh Lưu Gia
              </p>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-palace-emerald">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Trực tuyến
              </span>
            </div>
            <a
              href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
              onClick={() => setIsContactOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-editorial-cream transition-colors"
            >
              <span className="w-8 h-8 rounded-full bg-palace-emerald/10 text-palace-emerald flex items-center justify-center shrink-0">
                <FiPhoneCall className="w-4 h-4" />
              </span>
              <span className="text-xs font-medium text-stone-800">
                Gọi ngay ({BRAND_INFO.hotlinePrimary})
              </span>
            </a>
            <a
              href={BRAND_INFO.facebookUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsContactOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-editorial-cream transition-colors"
            >
              <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <FiSend className="w-4 h-4" />
              </span>
              <span className="text-xs font-medium text-stone-800">Chat qua Facebook Messenger</span>
            </a>
            <a
              href={`https://zalo.me/${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsContactOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-editorial-cream transition-colors"
            >
              <span className="w-8 h-8 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                <FiMessageCircle className="w-4 h-4" />
              </span>
              <span className="text-xs font-medium text-stone-800">
                Nhận mẫu Decor &amp; Menu qua Zalo
              </span>
            </a>
            <a
              href={BRAND_INFO.mapUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsContactOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-editorial-cream transition-colors"
            >
              <span className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <FiMapPin className="w-4 h-4" />
              </span>
              <span className="text-xs font-medium text-stone-800">Xem địa chỉ trên Google Map</span>
            </a>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setIsContactOpen((v) => !v)}
            aria-expanded={isContactOpen}
            className="h-12 px-4 rounded-full bg-palace-dark text-white shadow-xl border border-palace-gold/50 flex items-center gap-2 hover:bg-palace-green transition-colors cursor-pointer"
          >
            {isContactOpen ? (
              <>
                <FiX className="w-4 h-4 text-palace-gold" />
                <span className="text-xs font-semibold tracking-wide">Đóng</span>
              </>
            ) : (
              <>
                <span className="relative flex items-center justify-center">
                  <FiMessageCircle className="w-4 h-4 text-palace-gold" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-xs font-semibold tracking-wide">Liên hệ</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
