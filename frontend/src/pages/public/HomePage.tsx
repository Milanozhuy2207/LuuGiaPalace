import { FiArrowRight, FiBookOpen, FiGift, FiPhoneCall, FiStar } from 'react-icons/fi'
import { LuCrown, LuPartyPopper } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import BrandIntroSection from '../../components/home/BrandIntroSection'
import FeedbackBannerSection from '../../components/home/FeedbackBannerSection'
import HallSystemSection from '../../components/home/HallSystemSection'
import HeroSliderSection from '../../components/home/HeroSliderSection'
import IntroBentoSection from '../../components/home/IntroBentoSection'
import { BRAND_INFO, SAMPLE_MENU_PAGES } from '../../data/mockData'

const SERVICE_PILLARS = [
  {
    to: '/su-kien/thoi-noi-sinh-nhat',
    eyebrow: 'SỰ KIỆN GIA ĐÌNH',
    title: 'Thôi nôi & Sinh nhật',
    desc: 'Trọn gói không gian ấm cúng, tặng Decor 0 Đồng (bill ≥ 6tr) & Chú hề hoạt náo (≥ 6 bàn).',
    image: '/assets/decor/decor-01.jpg',
    icon: LuPartyPopper,
  },
  {
    to: '/su-kien/hoi-nghi',
    eyebrow: 'DOANH NGHIỆP',
    title: 'Hội nghị & Gala Dinner',
    desc: 'Đại sảnh Tầng 5 & Tầng 7 sức chứa đến 300 khách, màn hình LED, âm thanh ánh sáng chuẩn.',
    image: '/assets/spaces/hall-stage-2.jpg',
    icon: FiStar,
  },
  {
    to: '/phong-vip',
    eyebrow: 'PRIVATE DINING',
    title: 'Hệ thống 6 Phòng VIP',
    desc: 'Phòng VIP khép kín 6 – 20 khách tại Tầng 1 & Tầng 6, cách âm riêng tư, bàn tròn xoay.',
    image: '/assets/spaces/vip-room-1.jpg',
    icon: LuCrown,
  },
  {
    to: '/decor-0-dong',
    eyebrow: 'ĐẶC QUYỀN 0 ĐỒNG',
    title: 'Bộ sưu tập Decor',
    desc: 'Hàng chục mẫu trang trí thực tế cho bé gái, bé trai và sinh nhật — in tên riêng không phụ phí.',
    image: '/assets/decor/decor-08.jpg',
    icon: FiGift,
  },
]

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Slider tổng quan */}
      <HeroSliderSection />

      {/* 2. Giới thiệu thương hiệu Lưu Gia Palace */}
      <BrandIntroSection />

      {/* 3. Khối 4 Dịch vụ chủ lực dẫn sang các trang chuyên biệt */}
      <section className="py-18 lg:py-22 bg-editorial-cream border-b border-stone-200/70">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
                [ DỊCH VỤ &amp; KHÔNG GIAN CHUYÊN BIỆT ]
              </p>
              <h2 className="font-serif text-3xl sm:text-[42px] font-medium text-stone-900 leading-tight">
                Khám phá trải nghiệm đẳng cấp tại Lưu Gia Palace
              </h2>
            </div>
            <Link
              to="/gioi-thieu"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-palace-emerald hover:underline"
            >
              <span>Tìm hiểu về Lưu Gia Palace</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_PILLARS.map((card) => {
              const Icon = card.icon
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-xs hover:shadow-xl hover:border-palace-emerald/50 transition-all flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-palace-dark/85 text-palace-gold flex items-center justify-center border border-palace-gold/40">
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-palace-emerald">
                        {card.eyebrow}
                      </p>
                      <h3 className="font-serif text-2xl font-semibold text-stone-900 group-hover:text-palace-emerald transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed">{card.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-palace-emerald">
                      <span>Khám phá trang chi tiết</span>
                      <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. Giới thiệu tổng quan + Bộ ảnh Bento */}
      <IntroBentoSection />

      {/* 4. Spotlight Hệ thống 10 phòng */}
      <HallSystemSection />

      {/* 5. Teaser Thực đơn 27 trang dẫn sang trang /thuc-don */}
      <section className="py-18 lg:py-22 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
              [ CULINARY · ẨM THỰC ]
            </p>
            <h2 className="font-serif text-3xl sm:text-[42px] leading-tight font-medium text-stone-900">
              Thực đơn {BRAND_INFO.totalMenuPages} trang Hải sản tươi sống Hải Phòng
            </h2>
            <div className="w-16 h-[2px] bg-palace-emerald" />
            <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed">
              Từ món khai vị tinh tế, nem cua bể, hải sản tươi sống chế biến nóng đến lẩu đại tiệc
              đầy đặn. Đặc biệt <strong>{BRAND_INFO.promos.corkageRule}</strong>.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                to="/thuc-don"
                className="px-6 py-3 rounded-lg bg-palace-emerald hover:bg-palace-green text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors shadow-sm"
              >
                <FiBookOpen className="w-4 h-4" />
                <span>Mở bàn đọc Thực đơn</span>
              </Link>
              <Link
                to="/lien-he"
                className="px-5 py-3 rounded-lg border border-stone-200 hover:border-palace-emerald text-stone-700 text-sm font-medium transition-colors"
              >
                Nhận báo giá theo bàn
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

      {/* 6. Phản hồi khách hàng */}
      <FeedbackBannerSection />

      {/* 7. Banner CTA cuối trang dẫn sang trang Đặt lịch /lien-he */}
      <section className="py-16 lg:py-20 bg-editorial-cream">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
          <div className="rounded-3xl bg-palace-dark text-white p-8 sm:p-12 border border-palace-gold/40 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.24em] uppercase text-palace-gold">
                [ ĐẶT LỊCH XEM PHÒNG &amp; GIỮ ƯU ĐÃI ]
              </p>
              <h2 className="font-serif text-3xl sm:text-[40px] leading-tight font-medium">
                Sẵn sàng lên kế hoạch cho bữa tiệc đáng nhớ của bạn?
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Chọn ngày tiệc, khung giờ và phòng mong muốn — Sale Lưu Gia Palace sẽ phản hồi trong
                vòng 5 phút kèm ảnh phòng trống &amp; báo giá ưu đãi.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link
                to="/lien-he"
                className="px-7 py-3.5 rounded-xl bg-palace-coral hover:bg-[#d65342] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg transition-colors whitespace-nowrap"
              >
                <span>Đi tới trang Đặt lịch</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
                className="px-6 py-3 rounded-xl border border-palace-gold/50 text-palace-gold hover:bg-white/10 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <FiPhoneCall className="w-4 h-4" />
                <span>Gọi {BRAND_INFO.hotlinePrimary}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
