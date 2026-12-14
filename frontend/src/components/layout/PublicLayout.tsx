import { useEffect, useState } from 'react'
import {
  FiArrowRight,
  FiChevronDown,
  FiChevronRight,
  FiGift,
  FiLayers,
  FiMenu,
  FiPhoneCall,
  FiTag,
  FiX,
} from 'react-icons/fi'
import { LuCrown, LuPartyPopper } from 'react-icons/lu'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { BRAND_INFO } from '../../data/mockData'

const EVENT_DROPDOWN_ITEMS = [
  {
    to: '/decor-0-dong?type=boy',
    label: 'Sinh nhật bé trai',
    desc: 'Bộ mẫu Decor thôi nôi & sinh nhật tông xanh, rồng nhí, khinh khí cầu',
    icon: LuPartyPopper,
  },
  {
    to: '/decor-0-dong?type=girl',
    label: 'Sinh nhật bé gái',
    desc: 'Bộ mẫu Decor lâu đài hồng, nơ lụa, mây pastel in tên bé miễn phí',
    icon: FiGift,
  },
  {
    to: '/su-kien/thoi-noi-sinh-nhat',
    label: 'Tiệc Thôi nôi & Sinh nhật trọn gói',
    desc: 'Quy trình 4 bước, tặng Decor 0đ (bill ≥ 6tr) & Chú hề (≥ 6 bàn)',
    icon: LuCrown,
  },
  {
    to: '/bang-gia',
    label: 'Bảng giá mẫu Decor & Phụ kiện',
    desc: 'Niêm yết giá gói Tiêu chuẩn, Nâng cao 3D & hạng mục đi kèm',
    icon: FiTag,
  },
  {
    to: '/he-thong-phong',
    label: 'Hệ thống 10 phòng tiệc',
    desc: '6 Phòng VIP (Tầng 1 & 6) · 4 Hội trường (Tầng 5 & 7)',
    icon: FiLayers,
  },
]

const MOBILE_TOP_LINKS = [
  { to: '/gioi-thieu', label: 'Giới thiệu' },
  { to: '/bang-gia', label: 'Bảng giá Decor' },
  { to: '/decor-0-dong', label: 'Mẫu Decor 0đ' },
  { to: '/he-thong-phong', label: 'Phòng tiệc (10 phòng)' },
  { to: '/thuc-don', label: 'Thực đơn 27 trang' },
  { to: '/khach-hang', label: 'Đánh giá bố mẹ' },
  { to: '/lien-he', label: 'Đặt bàn tiệc cho bé' },
]

export default function PublicLayout() {
  const { pathname } = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileEventsOpen, setIsMobileEventsOpen] = useState(true)
  const [isScrolled, setIsScrolled] = useState(false)

  const isEventGroupActive =
    pathname.startsWith('/su-kien') || pathname === '/decor-0-dong' || pathname === '/he-thong-phong'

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

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'text-palace-gold font-semibold transition-colors'
      : 'text-stone-200 hover:text-palace-gold transition-colors'

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900">
      {/* 1. STICKY HEADER XANH NGỌC ĐẬM & VÀNG GOLD CHUẨN ẢNH 4 */}
      <header
        className={`sticky top-0 z-50 bg-[#062119]/96 backdrop-blur-md border-b transition-shadow duration-300 ${
          isScrolled
            ? 'border-palace-gold/30 shadow-[0_8px_28px_-8px_rgba(0,0,0,0.45)]'
            : 'border-white/10'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 xl:px-10 h-[76px] flex items-center justify-between gap-4">
          {/* Logo bên trái chuẩn Ảnh 4 */}
          <Link to="/" className="flex flex-col items-start group shrink-0">
            <span className="font-serif text-xl sm:text-[23px] font-semibold tracking-wider text-palace-gold whitespace-nowrap leading-none">
              LƯU GIA PALACE
            </span>
            <span className="mt-1 text-[9.5px] tracking-[0.22em] uppercase text-stone-300 font-medium whitespace-nowrap">
              TIỆC THÔI NÔI · SINH NHẬT BÉ
            </span>
          </Link>

          {/* Menu giữa (Desktop xl+) */}
          <nav className="hidden xl:flex items-center gap-6 text-[13.5px] font-medium whitespace-nowrap">
            <NavLink to="/gioi-thieu" className={navLinkClass}>
              Giới thiệu
            </NavLink>

            {/* Dropdown Sự kiện (Sinh nhật bé trai / bé gái / Thôi nôi / Bảng giá / Phòng) */}
            <div className="relative group py-2">
              <button
                type="button"
                className={`inline-flex items-center gap-1 transition-colors cursor-pointer ${
                  isEventGroupActive
                    ? 'text-palace-gold font-semibold'
                    : 'text-stone-200 group-hover:text-palace-gold'
                }`}
              >
                <span>Sự kiện</span>
                <FiChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-palace-gold group-hover:rotate-180 transition-transform duration-200" />
              </button>

              <div className="absolute left-0 top-full pt-3 w-[360px] opacity-0 invisible translate-y-1.5 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 transition-all duration-200 z-50">
                <div className="rounded-2xl bg-white text-stone-900 shadow-2xl border border-palace-gold/40 overflow-hidden">
                  <div className="px-4 py-2.5 bg-editorial-cream border-b border-stone-200/80 flex items-center justify-between">
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-palace-emerald">
                      TIỆC THÔI NÔI &amp; SINH NHẬT BÉ
                    </span>
                    <span className="text-[10.5px] font-medium text-amber-800">Decor 0đ</span>
                  </div>

                  <div className="p-2 space-y-1">
                    {EVENT_DROPDOWN_ITEMS.map((item) => {
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-editorial-cream transition-colors group/item whitespace-normal"
                        >
                          <span className="w-8 h-8 rounded-lg bg-palace-emerald/10 text-palace-emerald group-hover/item:bg-palace-green group-hover/item:text-palace-gold flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                            <Icon className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-stone-900 group-hover/item:text-palace-emerald transition-colors">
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
                    <span>Đặt lịch xem phòng &amp; nhận báo giá 5 phút</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <NavLink to="/bang-gia" className={navLinkClass}>
              Bảng giá
            </NavLink>
            <NavLink to="/decor-0-dong" className={navLinkClass}>
              Mẫu decor
            </NavLink>
            <NavLink to="/he-thong-phong" className={navLinkClass}>
              Phòng tiệc
            </NavLink>
            <NavLink to="/thuc-don" className={navLinkClass}>
              Thực đơn
            </NavLink>
            <NavLink to="/khach-hang" className={navLinkClass}>
              Đánh giá
            </NavLink>
          </nav>

          {/* Hotline + CTA Gold bên phải chuẩn Ảnh 4 */}
          <div className="hidden xl:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
              className="text-[13.5px] font-semibold text-stone-100 hover:text-palace-gold transition-colors whitespace-nowrap"
            >
              {BRAND_INFO.hotlinePrimary}
            </a>
            <Link
              to="/lien-he"
              className="px-5 py-2.5 rounded-full bg-palace-gold hover:bg-[#e1bd48] text-palace-dark font-bold text-xs tracking-wide uppercase transition-colors shadow-md whitespace-nowrap"
            >
              Đặt bàn ngay
            </Link>
          </div>

          {/* Mobile controls (< xl) */}
          <div className="flex items-center gap-2 xl:hidden shrink-0">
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
        <div className="fixed inset-0 z-50 xl:hidden">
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

                <div className="py-2.5">
                  <button
                    type="button"
                    onClick={() => setIsMobileEventsOpen((v) => !v)}
                    className="w-full py-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-palace-emerald cursor-pointer"
                  >
                    <span>Tiệc Thôi nôi &amp; Sinh nhật</span>
                    <FiChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isMobileEventsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isMobileEventsOpen && (
                    <div className="mt-2 pl-3 border-l-2 border-palace-gold/50 flex flex-col gap-1">
                      <Link
                        to="/decor-0-dong?type=boy"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="py-2 flex items-center justify-between text-sm font-medium text-stone-800 hover:text-palace-emerald"
                      >
                        <span>Sinh nhật bé trai</span>
                        <FiChevronRight className="w-4 h-4 text-stone-400" />
                      </Link>
                      <Link
                        to="/decor-0-dong?type=girl"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="py-2 flex items-center justify-between text-sm font-medium text-stone-800 hover:text-palace-emerald"
                      >
                        <span>Sinh nhật bé gái</span>
                        <FiChevronRight className="w-4 h-4 text-stone-400" />
                      </Link>
                      <Link
                        to="/su-kien/thoi-noi-sinh-nhat"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="py-2 flex items-center justify-between text-sm font-medium text-stone-800 hover:text-palace-emerald"
                      >
                        <span>Thôi nôi &amp; Sinh nhật trọn gói</span>
                        <FiChevronRight className="w-4 h-4 text-stone-400" />
                      </Link>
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
                className="w-full py-3 rounded-lg bg-palace-green text-palace-gold text-sm font-bold flex items-center justify-center"
              >
                Đặt bàn tiệc cho bé ngay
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

      {/* 3. FOOTER TẬP TRUNG TIỆC SINH NHẬT BÉ TRAI / BÉ GÁI & ƯU ĐÃI */}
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

            {/* Cột 2: MỤC LỤC TIỆC CHO BÉ (Chia gọn Sinh nhật bé trai & Sinh nhật bé gái) */}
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
                    to="/bang-gia"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Bảng giá thành mẫu Decor</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/he-thong-phong"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Hệ thống 10 phòng tiệc (Tầng 1 &amp; 5–7)</span>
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

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
            <p className="font-serif text-sm text-palace-gold tracking-wider">LƯU GIA PALACE</p>
            <p>Nhà hàng &amp; trung tâm tiệc thôi nôi, sinh nhật bé — 35 Nguyễn Đức Cảnh, Hải Phòng</p>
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
      </footer>

      {/* 4. CỤM 2 NÚT TRÒN NỔI BÊN PHẢI (ZALO XANH + GỌI ĐIỆN CORAL) CHUẨN ẢNH 4 */}
      <div className="fixed bottom-20 right-4 lg:bottom-8 lg:right-6 z-40 flex flex-col items-center gap-2.5">
        <a
          href={`https://zalo.me/${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat Zalo Lưu Gia Palace"
          className="w-12 h-12 rounded-full bg-[#0B66FF] hover:bg-[#0953D4] text-white shadow-xl flex items-center justify-center text-[11px] font-bold tracking-tight transition-transform hover:scale-105"
        >
          Zalo
        </a>
        <a
          href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
          aria-label="Gọi Hotline Lưu Gia Palace"
          className="w-12 h-12 rounded-full bg-palace-coral hover:bg-[#d65342] text-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
        >
          <FiPhoneCall className="w-5 h-5" />
        </a>
      </div>
    </div>
  )
}
