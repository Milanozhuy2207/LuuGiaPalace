import { FiArrowRight, FiCheckCircle, FiGift, FiLayers, FiMapPin, FiStar } from 'react-icons/fi'
import { LuCrown, LuPartyPopper } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import IntroBentoSection from '../../components/home/IntroBentoSection'
import { BRAND_INFO, FLOOR_DIRECTORY } from '../../data/mockData'

const CORE_VALUES = [
  {
    icon: LuCrown,
    title: 'Kiến trúc Hoàng gia & Riêng tư',
    desc: 'Thiết kế tường xanh phào vàng, đèn chùm pha lê và hệ thống 6 Phòng VIP khép kín cho gia đình & tiếp đón đối tác.',
  },
  {
    icon: FiGift,
    title: 'Đặc quyền Decor 0 Đồng',
    desc: BRAND_INFO.promos.freeDecorRule + ' — in tên bé, thiết kế theo chủ đề riêng không phát sinh chi phí ẩn.',
  },
  {
    icon: LuPartyPopper,
    title: 'Trọn gói Hoạt náo & Rượu quê',
    desc: `${BRAND_INFO.promos.clownRule}. ${BRAND_INFO.promos.corkageRule}.`,
  },
]

export default function AboutPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="ABOUT LƯU GIA PALACE"
        title="Câu chuyện không gian & Ẩm thực tại trung tâm Hải Phòng"
        subtitle="Tọa lạc tại Số 35 Nguyễn Đức Cảnh, Lưu Gia Palace là điểm hẹn quen thuộc cho những bữa tiệc sinh nhật, thôi nôi ấm cúng và hội nghị đẳng cấp tại Hải Phòng."
        backgroundImage="/photos/spaces/vip-room-1.webp"
        breadcrumbs={[{ label: 'Giới thiệu' }]}
      />

      {/* Khối Intro Bento + Lightbox */}
      <IntroBentoSection />

      {/* 3 Trụ cột giá trị khác biệt */}
      <section className="py-18 lg:py-22 bg-editorial-cream border-y border-stone-200/70">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
              [ WHY LƯU GIA PALACE ]
            </p>
            <h2 className="font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
              Vì sao gia đình &amp; doanh nghiệp chọn Lưu Gia Palace?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_VALUES.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white p-6 sm:p-7 border border-stone-200/80 shadow-xs space-y-3.5"
                >
                  <span className="w-11 h-11 rounded-xl bg-palace-dark text-palace-gold flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-stone-900">{item.title}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Sơ đồ 4 tầng thực tế */}
      <section className="py-18 lg:py-22 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
                [ FLOOR ARCHITECTURE ]
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
                Quy hoạch 4 Tầng phục vụ (Tầng 1 &amp; Tầng 5 – 7)
              </h2>
            </div>
            <Link
              to="/he-thong-phong"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-palace-emerald hover:underline"
            >
              <span>Khám phá chi tiết 10 không gian</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FLOOR_DIRECTORY.map((floor) => (
              <div
                key={floor.floorLabel}
                className="rounded-2xl bg-editorial-gray p-6 border border-stone-200/80 space-y-3"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-palace-emerald">
                  <FiLayers className="w-3.5 h-3.5" />
                  {floor.floorLabel}
                </span>
                <p className="text-sm text-stone-700 font-medium leading-relaxed">
                  {floor.roomsSummary}
                </p>
              </div>
            ))}
          </div>

          {/* CTA cuối trang */}
          <div className="rounded-2xl bg-palace-dark text-white p-7 sm:p-10 border border-palace-gold/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-palace-gold">
                <FiMapPin className="w-4 h-4" />
                <span>{BRAND_INFO.address}</span>
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium">
                Đặt lịch khảo sát sảnh &amp; trải nghiệm không gian trực tiếp
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1">
                  <FiCheckCircle className="w-3.5 h-3.5 text-palace-gold" /> Tư vấn tận tâm 1-1
                </span>
                <span className="inline-flex items-center gap-1">
                  <FiStar className="w-3.5 h-3.5 text-palace-gold" /> Mở cửa {BRAND_INFO.openHours}
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/lien-he"
                className="px-6 py-3 rounded-lg bg-palace-emerald hover:bg-palace-green text-white text-sm font-semibold transition-colors"
              >
                Đặt lịch xem phòng
              </Link>
              <Link
                to="/thuc-don"
                className="px-5 py-3 rounded-lg border border-palace-gold/50 text-palace-gold hover:bg-white/10 text-sm font-medium transition-colors"
              >
                Xem thực đơn 27 trang
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
