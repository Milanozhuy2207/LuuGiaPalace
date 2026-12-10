import { FiGift } from 'react-icons/fi'
import { LuPartyPopper } from 'react-icons/lu'
import { BRAND_INFO, REAL_DECOR_GALLERY } from '../../data/mockData'

export default function DecorShowcaseSection() {
  // TODO [LOGIC - FEN]: Có thể thêm lọc mẫu Decor theo chủ đề (Bé gái / Bé trai / Sinh nhật người lớn)
  // hoặc bấm vào thẻ Decor để tự điền mã mẫu Decor vào Form Đặt Lịch bên dưới.

  return (
    <section id="decor-0-dong" className="py-20 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Header 2 cột */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-palace-emerald">
              [ DECOR 0 ĐỒNG · TẶNG CHÚ HỀ ]
            </p>
            <h2 className="mt-2.5 font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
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

        {/* Lưới 4 mẫu Decor thực tế lấy từ Google Drive của khách */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REAL_DECOR_GALLERY.map((item) => (
            <article key={item.id} className="group flex flex-col">
              <div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-stone-100 shadow-sm">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-xs text-[11px] font-semibold text-palace-green shadow-xs">
                  {item.categoryLabel}
                </span>
              </div>
              <h3 className="mt-3.5 font-semibold text-[15px] text-stone-900 group-hover:text-palace-emerald transition-colors">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-500">{item.subtitle}</p>
              <p className="mt-1.5 text-[11.5px] font-medium text-palace-emerald">
                Lắp đẹp tại: {item.recommendedRooms}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
