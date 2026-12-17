import { FiArrowRight, FiCheckCircle, FiMapPin } from 'react-icons/fi'
import { LuCrown } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { BRAND_INFO } from '../../data/mockData'

const BRAND_HIGHLIGHTS = [
  '6 Phòng VIP & 4 Hội trường (10 không gian) tại Tầng 1 & Tầng 5 – 7: từ Phòng VIP 1 bàn đến Hội trường lớn trên 50 khách',
  'Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT) — in tên bé theo chủ đề Sinh nhật bé trai / bé gái',
  'Tặng Chú hề hoạt náo vặn bóng (tiệc ≥ 6 bàn) & Free mang rượu nấu, rượu ngâm vào phòng',
]

export default function BrandIntroSection() {
  return (
    <section className="py-18 lg:py-22 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Cột trái (6 cột): Ảnh tiệc Thôi nôi & Sinh nhật thực tế đồng nhất */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-palace-gold/30 aspect-[4/3.5] bg-palace-dark">
            <img
              src="/photos/spaces/vip-room-1.webp"
              alt="Không gian tổ chức tiệc thôi nôi & sinh nhật tại Lưu Gia Palace Hải Phòng"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-palace-dark/45 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Ảnh phụ góc trên trái: Phòng VIP setup tiệc sinh nhật thực tế */}
          <div className="hidden sm:block absolute -top-5 -left-5 w-36 h-36 rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-stone-100">
            <img
              src="/photos/spaces/vip-room-4.webp"
              alt="Phòng VIP tiệc sinh nhật ấm cúng tại Lưu Gia Palace"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thẻ định vị địa chỉ nổi góc dưới phải */}
          <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 rounded-2xl bg-palace-dark text-white px-5 py-4 shadow-2xl border border-palace-gold/45 flex items-center gap-3.5 max-w-xs">
            <span className="w-11 h-11 rounded-xl bg-palace-green text-palace-gold flex items-center justify-center shrink-0 border border-palace-gold/35">
              <LuCrown className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-palace-gold">
                TRUNG TÂM HẢI PHÒNG
              </p>
              <p className="text-sm font-semibold text-white truncate">35 Nguyễn Đức Cảnh</p>
              <p className="text-[11px] text-stone-300 inline-flex items-center gap-1">
                <FiMapPin className="w-3 h-3 text-palace-gold shrink-0" />
                <span>Tầng 1 &amp; Tầng 5 – 7</span>
              </p>
            </div>
          </div>
        </div>

        {/* Cột phải (6 cột): Câu chuyện thương hiệu & Chỉ số vàng */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-palace-emerald">
            [ GIỚI THIỆU · LƯU GIA PALACE ]
          </p>

          <h2 className="font-serif text-3xl sm:text-[42px] leading-[1.14] font-medium text-palace-green">
            Không gian tổ chức tiệc Thôi nôi &amp; Sinh nhật bé được yêu thích tại Hải Phòng
          </h2>

          <div className="w-16 h-[2px] bg-palace-emerald" />

          <p className="text-[15px] leading-relaxed text-stone-600">
            <strong>Lưu Gia Palace</strong> đồng hành cùng các gia đình Hải Phòng lưu giữ dấu mốc
            đầy tháng, thôi nôi và sinh nhật đáng nhớ cho các bé. Từ bữa tiệc ấm cúng 1 bàn tại
            Phòng VIP Tầng 1 đến tiệc lớn trên 50 khách trên sảnh đèn chùm Tầng 5 – 7, đội ngũ của
            chúng tôi chuẩn bị trọn gói để bố mẹ thảnh thơi đón khách.
          </p>

          <ul className="space-y-2.5 text-sm text-stone-700">
            {BRAND_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <FiCheckCircle className="w-4 h-4 text-palace-emerald shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* 3 chỉ số tóm gọn */}
          <div className="pt-2 grid grid-cols-3 gap-4 border-t border-stone-200/80">
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-palace-green">10</p>
              <p className="mt-0.5 text-xs text-stone-500">Phòng VIP &amp; Đại sảnh</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-palace-green">
                {BRAND_INFO.totalMenuPages}
              </p>
              <p className="mt-0.5 text-xs text-stone-500">Trang thực đơn đặc sản</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-palace-green">
                0 Đồng
              </p>
              <p className="mt-0.5 text-xs text-stone-500">Decor tặng từ bill 6tr (chưa gồm VAT)</p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              to="/gioi-thieu"
              className="px-6 py-3 rounded-lg bg-palace-dark hover:bg-palace-green text-palace-gold text-sm font-semibold inline-flex items-center gap-2 transition-colors shadow-sm"
            >
              <span>Tìm hiểu câu chuyện Lưu Gia</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/he-thong-phong"
              className="px-5 py-3 rounded-lg border border-stone-200 hover:border-palace-emerald text-stone-700 hover:text-palace-emerald text-sm font-medium transition-colors"
            >
              Xem sơ đồ 10 phòng
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
