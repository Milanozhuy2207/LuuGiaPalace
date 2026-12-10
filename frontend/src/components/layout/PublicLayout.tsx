import {
  FiArrowRight,
  FiChevronRight,
  FiMapPin,
  FiMenu,
  FiMessageCircle,
  FiPhoneCall,
  FiSend,
} from 'react-icons/fi'
import { LuCrown } from 'react-icons/lu'
import { Link, Outlet } from 'react-router-dom'
import { BRAND_INFO } from '../../data/mockData'

export default function PublicLayout() {
  // TODO [LOGIC - FEN]: Thêm useState đóng/mở menu mobile (isMobileMenuOpen)
  // và useState bật/tắt hộp Popover nút nổi "Liên hệ" góc dưới phải (isContactOpen)

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900">
      {/* 1. STICKY HEADER TRẮNG CHIA ĐÔI — LOGO ĐẶT CHÍNH TÂM (Chuẩn phong cách Lạc Hồng Palace) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-palace-emerald/20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-10 h-[84px] flex items-center justify-between xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-6">
          {/* Cánh trái (Desktop xl+) */}
          <nav className="hidden xl:flex items-center gap-5 text-[13.5px] font-normal text-stone-700 whitespace-nowrap">
            <a href="/#gioi-thieu" className="hover:text-palace-emerald transition-colors">
              Thôi nôi &amp; Sinh nhật
            </a>
            <a href="/#he-thong-phong" className="hover:text-palace-emerald transition-colors">
              Tổ chức sự kiện
            </a>
            <a href="/#he-thong-phong" className="hover:text-palace-emerald transition-colors">
              Phòng VIP
            </a>
            <a href="/#decor-0-dong" className="hover:text-palace-emerald transition-colors">
              Decor 0 Đồng
            </a>
          </nav>

          {/* Logo Trung tâm */}
          <Link to="/" className="flex flex-col items-start xl:items-center group shrink-0 px-2">
            <div className="flex items-center gap-2">
              <LuCrown className="w-6 h-6 text-palace-gold shrink-0" />
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-palace-emerald whitespace-nowrap">
                LƯU GIA PALACE
              </span>
            </div>
            <span className="text-[10px] tracking-[0.24em] uppercase text-palace-gold font-medium">
              RESTAURANT · EVENT · VIP
            </span>
          </Link>

          {/* Cánh phải (Desktop xl+) */}
          <div className="hidden xl:flex items-center justify-end gap-5 text-[13.5px] text-stone-700 whitespace-nowrap">
            <a href="/#thuc-don" className="hover:text-palace-emerald transition-colors">
              Thực đơn
            </a>
            <a href="/#he-thong-phong" className="hover:text-palace-emerald transition-colors">
              Hệ thống 10 phòng
            </a>
            <a href="/#phan-hoi" className="hover:text-palace-emerald transition-colors">
              Khách hàng
            </a>
            <a
              href="/#lien-he"
              className="px-4.5 py-2.5 rounded-[6px] bg-palace-emerald text-white font-medium text-[13.5px] hover:bg-palace-green transition-colors shadow-sm"
            >
              Liên hệ ngay
            </a>
          </div>

          {/* Nút Hamburger trên Mobile & Tablet (< xl) */}
          <div className="flex items-center gap-3 xl:hidden">
            <a
              href="/#lien-he"
              className="px-3.5 py-2 rounded-[6px] bg-palace-emerald text-white text-xs font-medium"
            >
              Đặt lịch
            </a>
            <button
              type="button"
              aria-label="Mở menu điều hướng"
              className="p-2 rounded-md border border-stone-200 text-stone-700 hover:bg-stone-50"
            >
              <FiMenu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. VÙNG NỘI DUNG TRANG */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* 3. FOOTER 3 CỘT NỀN TỐI (Chuẩn bố cục Lạc Hồng Palace) */}
      <footer className="bg-palace-dark text-stone-300 pt-16 pb-10 border-t border-palace-gold/20">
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
                MỤC LỤC KHÔNG GIAN &amp; DỊCH VỤ
              </h3>
              <ul className="space-y-2.5 text-sm text-stone-400">
                <li>
                  <a
                    href="/#gioi-thieu"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Tiệc sinh nhật bé &amp; Thôi nôi trọn gói</span>
                  </a>
                </li>
                <li>
                  <a
                    href="/#he-thong-phong"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Hệ thống 6 Phòng VIP riêng tư (Tầng 1 &amp; Tầng 6)</span>
                  </a>
                </li>
                <li>
                  <a
                    href="/#he-thong-phong"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Hệ thống 4 Hội trường sự kiện (Tầng 5 &amp; Tầng 7)</span>
                  </a>
                </li>
                <li>
                  <a
                    href="/#thuc-don"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Thực đơn {BRAND_INFO.totalMenuPages} trang hải sản &amp; đặc sản</span>
                  </a>
                </li>
                <li>
                  <a
                    href="/#decor-0-dong"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <FiChevronRight className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>Bộ sưu tập mẫu trang trí Decor 0 Đồng</span>
                  </a>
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

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
            <p>© 2026 Lưu Gia Palace — Nhà Hàng &amp; Trung Tâm Hội Nghị Tiệc Cưới. All rights reserved.</p>
            <p>35 Nguyễn Đức Cảnh, Hải Phòng · Hotline: {BRAND_INFO.hotlinePrimary}</p>
          </div>
        </div>
      </footer>

      {/* 4. NÚT NỔI "LIÊN HỆ" GÓC DƯỚI PHẢI + HỘP POPOVER NHANH (Giống Lạc Hồng Palace)
          Gợi ý cho fen: Dùng group-hover sẵn cho UI mượt, fen có thể nâng cấp sang useState click toggle */}
      <div className="fixed bottom-6 right-6 z-50 group">
        {/* Popover 4 kênh chuyển đổi nhanh */}
        <div className="mb-3 w-72 rounded-xl bg-white shadow-2xl border border-stone-200/80 p-3 space-y-1.5 opacity-0 pointer-events-none translate-y-2 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0 transition-all duration-200">
          <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
            Kết nối nhanh với Lưu Gia Palace
          </p>
          <a
            href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-editorial-cream transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-palace-emerald/10 text-palace-emerald flex items-center justify-center">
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
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-editorial-cream transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              <FiSend className="w-4 h-4" />
            </span>
            <span className="text-xs font-medium text-stone-800">Chat qua Facebook Messenger</span>
          </a>
          <a
            href="/#lien-he"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-editorial-cream transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center">
              <FiMessageCircle className="w-4 h-4" />
            </span>
            <span className="text-xs font-medium text-stone-800">Nhận mẫu Decor &amp; Menu qua Zalo</span>
          </a>
          <a
            href={BRAND_INFO.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-editorial-cream transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <FiMapPin className="w-4 h-4" />
            </span>
            <span className="text-xs font-medium text-stone-800">Xem địa chỉ trên Google Map</span>
          </a>
        </div>

        {/* Nút tròn đen/xanh nổi bật */}
        <div className="flex justify-end">
          <button
            type="button"
            className="h-13 px-4 rounded-full bg-palace-dark text-white shadow-xl border border-palace-gold/40 flex items-center gap-2 hover:bg-palace-green transition-colors cursor-pointer"
          >
            <FiMessageCircle className="w-5 h-5 text-palace-gold" />
            <span className="text-xs font-semibold tracking-wide">Liên hệ</span>
          </button>
        </div>
      </div>
    </div>
  )
}
