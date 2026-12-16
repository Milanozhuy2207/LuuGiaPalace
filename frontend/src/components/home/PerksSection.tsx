import { FiArrowRight, FiClock, FiStar } from 'react-icons/fi'
import { LuPartyPopper, LuWine } from 'react-icons/lu'
import { Link } from 'react-router-dom'

export default function PerksSection() {
  return (
    <section id="uu-dai" className="py-18 lg:py-22 bg-[#FAF9F5] border-b border-stone-200/70">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
        {/* Header 2 cột chuẩn Ảnh 3 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
              ĐẶT TIỆC TẠI LƯU GIA, BỐ MẸ ĐƯỢC TẶNG
            </p>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-medium text-palace-green">
              4 đặc quyền, không phụ phí
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md leading-relaxed">
            Áp dụng cho mọi tiệc thôi nôi và sinh nhật bé. Điều kiện ghi rõ dưới từng ưu đãi, không
            có chi phí ẩn.
          </p>
        </div>

        {/* 4 thẻ ưu đãi (3 thẻ trắng + 1 thẻ xanh đậm nhấn mạnh) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Decor 0đ */}
          <article className="rounded-2xl bg-white p-6 sm:p-7 border border-stone-200/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="w-11 h-11 rounded-xl bg-palace-green text-palace-gold flex items-center justify-center">
                <FiStar className="w-5 h-5" />
              </span>
              <div className="space-y-2">
                <p className="font-serif text-4xl font-semibold text-palace-green">0đ</p>
                <h3 className="text-base font-bold text-stone-900">Trọn gói decor in tên bé</h3>
                <p className="text-xs sm:text-[13.5px] text-stone-600 leading-relaxed">
                  Phông nền, bóng bay, bàn gallery, bảng tên theo chủ đề sinh nhật bé trai / bé gái.
                </p>
              </div>
            </div>
            <p className="pt-4 border-t border-stone-100 text-xs font-semibold text-palace-emerald">
              Hóa đơn từ 6.000.000đ trở lên (chưa bao gồm thuế VAT)
            </p>
          </article>

          {/* Card 2: Tặng chú hề */}
          <article className="rounded-2xl bg-white p-6 sm:p-7 border border-stone-200/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="w-11 h-11 rounded-xl bg-palace-green text-palace-gold flex items-center justify-center">
                <LuPartyPopper className="w-5 h-5" />
              </span>
              <div className="space-y-2">
                <p className="font-serif text-4xl font-semibold text-palace-green">Tặng</p>
                <h3 className="text-base font-bold text-stone-900">Chú hề hoạt náo</h3>
                <p className="text-xs sm:text-[13.5px] text-stone-600 leading-relaxed">
                  Vặn bóng nghệ thuật, tổ chức trò chơi, dẫn nghi thức bốc đồ thôi nôi vui nhộn cho
                  bé.
                </p>
              </div>
            </div>
            <p className="pt-4 border-t border-stone-100 text-xs font-semibold text-palace-emerald">
              Tiệc từ 6 bàn trở lên
            </p>
          </article>

          {/* Card 3: Free mang rượu */}
          <article className="rounded-2xl bg-white p-6 sm:p-7 border border-stone-200/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="w-11 h-11 rounded-xl bg-palace-green text-palace-gold flex items-center justify-center">
                <LuWine className="w-5 h-5" />
              </span>
              <div className="space-y-2">
                <p className="font-serif text-4xl font-semibold text-palace-green">Free</p>
                <h3 className="text-base font-bold text-stone-900">Mang rượu vào phòng</h3>
                <p className="text-xs sm:text-[13.5px] text-stone-600 leading-relaxed">
                  Rượu nấu, rượu ngâm gia đình mang đến phòng tiệc hoàn toàn không tính phí mở chai.
                </p>
              </div>
            </div>
            <p className="pt-4 border-t border-stone-100 text-xs font-semibold text-palace-emerald">
              Áp dụng mọi tiệc
            </p>
          </article>

          {/* Card 4: Dark Accent — 5 phút báo giá */}
          <article className="rounded-2xl bg-palace-green text-white p-6 sm:p-7 border border-palace-gold/35 shadow-xl flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="w-11 h-11 rounded-xl bg-palace-gold text-palace-dark flex items-center justify-center">
                <FiClock className="w-5 h-5" />
              </span>
              <div className="space-y-2">
                <p className="font-serif text-4xl font-semibold text-palace-gold">Tư vấn 1-1</p>
                <h3 className="text-base font-bold text-white">Báo giá &amp; ảnh phòng trống</h3>
                <p className="text-xs sm:text-[13.5px] text-stone-200/90 leading-relaxed">
                  Để lại số điện thoại, Sale gửi qua Zalo trong khung giờ 09h00 – 22h30 kèm ảnh
                  phòng trống &amp; gợi ý thực đơn.
                </p>
              </div>
            </div>
            <Link
              to="/lien-he"
              className="pt-4 border-t border-white/15 inline-flex items-center gap-1.5 text-xs font-bold text-palace-gold hover:text-amber-300 transition-colors"
            >
              <span>Giữ ưu đãi ngay</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  )
}
