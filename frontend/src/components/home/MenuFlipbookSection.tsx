import {
  FiChevronLeft,
  FiChevronRight,
  FiGrid,
  FiMaximize2,
  FiZoomIn,
} from 'react-icons/fi'
import { BRAND_INFO, SAMPLE_MENU_PAGES } from '../../data/mockData'

export default function MenuFlipbookSection() {
  // TODO [LOGIC - FEN]:
  // 1. Dùng useState quản lý cặp trang đang mở (ví dụ spreadIndex: 0 -> trang 1-2, 1 -> trang 3-4...)
  // 2. Viết hàm handlePrevPage / handleNextPage, chế độ Zoom ảnh rõ chữ & Modal xem lưới 27 trang thực đơn.
  const leftPage = SAMPLE_MENU_PAGES[1]
  const rightPage = SAMPLE_MENU_PAGES[2]

  return (
    <section id="thuc-don" className="py-20 lg:py-24 bg-editorial-cream">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 flex flex-col items-center">
        {/* Tiêu đề chính giữa chuẩn [ CULINARY ] Thực đơn của Lạc Hồng Palace */}
        <p className="text-xs font-medium tracking-[0.22em] uppercase text-palace-emerald">
          [ CULINARY ]
        </p>
        <h2 className="mt-2.5 font-serif text-3xl sm:text-[40px] font-medium text-stone-900 text-center">
          Thực đơn Lưu Gia Palace
        </h2>
        <p className="mt-3 max-w-2xl text-center text-sm sm:text-[15px] text-stone-600">
          Lật xem trực tiếp trọn bộ {BRAND_INFO.totalMenuPages} trang thực đơn hải sản tươi sống
          &amp; đặc sản · Đặc biệt: <strong>{BRAND_INFO.promos.corkageRule}</strong>
        </p>

        {/* Bàn đọc Flipbook mở đôi 2 trang thực đơn thật */}
        <div className="mt-10 w-full flex items-center justify-center gap-4 sm:gap-7">
          {/* Nút lùi trang */}
          <button
            type="button"
            aria-label="Trang thực đơn trước"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white border border-stone-200 shadow-md flex items-center justify-center text-stone-700 hover:border-palace-emerald hover:text-palace-emerald transition-colors shrink-0 cursor-pointer"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>

          {/* Khung quyển Menu mở đôi (trên Mobile hiển thị 1 trang, trên md+ mở 2 trang song song) */}
          <div className="bg-palace-dark p-2 sm:p-3 rounded-xl shadow-2xl border border-palace-gold/30 grid grid-cols-1 md:grid-cols-2 gap-1.5 max-w-[880px] w-full">
            <div className="relative overflow-hidden rounded-[6px] bg-stone-100 aspect-[3/4.1]">
              <img
                src={leftPage.image}
                alt={leftPage.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden md:block relative overflow-hidden rounded-[6px] bg-stone-100 aspect-[3/4.1]">
              <img
                src={rightPage.image}
                alt={rightPage.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Nút tiến trang */}
          <button
            type="button"
            aria-label="Trang thực đơn tiếp theo"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-palace-emerald shadow-md flex items-center justify-center text-white hover:bg-palace-green transition-colors shrink-0 cursor-pointer"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Thanh công cụ nổi bên dưới Flipbook (Trang X / 27, Lưới trang thu nhỏ, Phóng to, Toàn màn hình) */}
        <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-4 sm:gap-7 px-6 py-3 rounded-full bg-white shadow-lg border border-stone-200/80 text-xs sm:text-[13px] text-stone-600">
          <span className="font-semibold text-palace-green">
            Trang 2 – 3 / {BRAND_INFO.totalMenuPages}
          </span>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 hover:text-palace-emerald transition-colors cursor-pointer"
          >
            <FiGrid className="w-4 h-4" />
            <span>Xem lưới {BRAND_INFO.totalMenuPages} trang</span>
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 hover:text-palace-emerald transition-colors cursor-pointer"
          >
            <FiZoomIn className="w-4 h-4" />
            <span>Phóng to rõ chữ</span>
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-palace-emerald font-medium hover:underline cursor-pointer"
          >
            <FiMaximize2 className="w-4 h-4" />
            <span>Toàn màn hình</span>
          </button>
        </div>
      </div>
    </section>
  )
}
