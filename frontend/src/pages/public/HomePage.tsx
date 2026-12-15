import { FiArrowRight, FiBookOpen } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import BrandIntroSection from '../../components/home/BrandIntroSection'
import DecorPricingSection from '../../components/home/DecorPricingSection'
import DecorShowcaseSection from '../../components/home/DecorShowcaseSection'
import FeedbackBannerSection from '../../components/home/FeedbackBannerSection'
import HallSystemSection from '../../components/home/HallSystemSection'
import HeroSliderSection from '../../components/home/HeroSliderSection'
import HomeBottomBookingSection from '../../components/home/HomeBottomBookingSection'
import PerksSection from '../../components/home/PerksSection'
import { BRAND_INFO, SAMPLE_MENU_PAGES } from '../../data/mockData'

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Slider Xanh Ngọc + Thanh giữ ngày nhanh chuẩn Ảnh 4 */}
      <HeroSliderSection />

      {/* 2. Giới thiệu Lưu Gia Palace — đưa lên đầu phần nội dung main */}
      <BrandIntroSection />

      {/* 3. 4 đặc quyền, không phụ phí chuẩn Ảnh 3 */}
      <PerksSection />

      {/* 4. Bảng giá thành mẫu Decor (ẩn bảng phụ kiện đi kèm ở trang chủ) */}
      <DecorPricingSection showAddonsTable={false} />

      {/* 5. Bộ sưu tập Decor 0 Đồng chuẩn Ảnh 2 */}
      <DecorShowcaseSection defaultLimit={8} />

      {/* 6. Hệ thống 10 phòng tiệc (Tầng 1 & Tầng 5 – 7) */}
      <HallSystemSection />

      {/* 7. Teaser Thực đơn 27 trang dẫn sang trang /thuc-don */}
      <section className="py-18 lg:py-22 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
              [ CULINARY · THỰC ĐƠN TIỆC BÉ ]
            </p>
            <h2 className="font-serif text-3xl sm:text-[42px] leading-tight font-medium text-palace-green">
              Thực đơn {BRAND_INFO.totalMenuPages} trang Hải sản tươi sống Hải Phòng
            </h2>
            <div className="w-16 h-[2px] bg-palace-emerald" />
            <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed">
              Món ăn cân bằng khẩu vị cho cả đại gia đình lẫn các bé nhỏ: súp hải sản, nem cua bể,
              tôm hùm bỏ lò phô mai, ghẹ biển hấp nóng. Đặc biệt:{' '}
              <strong>{BRAND_INFO.promos.corkageRule}</strong>.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                to="/thuc-don"
                className="px-6 py-3 rounded-full bg-palace-green hover:bg-palace-emerald text-palace-gold hover:text-white text-sm font-bold inline-flex items-center gap-2 transition-colors shadow-sm"
              >
                <FiBookOpen className="w-4 h-4" />
                <span>Mở bàn đọc Thực đơn</span>
              </Link>
              <Link
                to="/bang-gia"
                className="px-5 py-3 rounded-full border border-stone-300 hover:border-palace-emerald text-stone-700 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Xem bảng giá Decor</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4 bg-palace-dark p-3.5 sm:p-5 rounded-2xl border border-palace-gold/35 shadow-2xl">
            <Link
              to="/thuc-don"
              className="relative rounded-xl overflow-hidden bg-palace-green/40 aspect-[4/3.6] group"
            >
              <img
                src="/assets/spaces/food-seafood-1.jpg"
                alt="Ghẹ biển tươi sống hấp nóng tại Lưu Gia Palace"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-palace-dark/85 text-palace-gold text-[11px] font-semibold">
                Hải sản tươi sống Hải Phòng
              </span>
            </Link>
            <Link
              to="/thuc-don"
              className="relative rounded-xl overflow-hidden bg-palace-green/40 aspect-[4/3.6] group"
            >
              <img
                src="/assets/spaces/food-seafood-2.jpg"
                alt="Tôm hùm bỏ lò phô mai đặc sản tiệc Lưu Gia Palace"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-palace-dark/85 text-palace-gold text-[11px] font-semibold">
                Tôm hùm bỏ lò phô mai
              </span>
            </Link>
            {SAMPLE_MENU_PAGES.slice(1, 3).map((page) => (
              <Link
                key={page.pageNumber}
                to="/thuc-don"
                className="relative rounded-xl overflow-hidden bg-[#FAF8F4] aspect-[3/3.4] group"
              >
                <img
                  src={page.image}
                  alt={page.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-palace-dark/85 text-palace-gold text-[11px] font-semibold">
                  Thực đơn · Trang {page.pageNumber}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Phản hồi phụ huynh */}
      <FeedbackBannerSection />

      {/* 9. Khối Đặt bàn tiệc cho bé cuối Trang chủ chuẩn Ảnh 1 (Sinh nhật bé trai / bé gái) */}
      <HomeBottomBookingSection />
    </>
  )
}
