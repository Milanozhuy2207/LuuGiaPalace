import { FiCheckCircle, FiExternalLink, FiMapPin } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import FeedbackBannerSection from '../../components/home/FeedbackBannerSection'
import { BRAND_INFO } from '../../data/mockData'

const REAL_SPACE_HIGHLIGHTS = [
  {
    src: '/photos/spaces/vip-room-1.webp',
    title: 'Phòng VIP bàn dài tường phào vàng',
    caption: 'Không gian khép kín riêng tư với góc setup bóng sinh nhật',
  },
  {
    src: '/photos/spaces/vip-room-2.webp',
    title: 'Không gian bàn tròn view cửa kính thành phố',
    caption: 'Ánh sáng tự nhiên thoáng đẹp cho bữa tiệc gia đình & thôi nôi',
  },
  {
    src: '/photos/spaces/vip-room-4.webp',
    title: 'Phòng VIP chuẩn bị sẵn góc backdrop cho bé',
    caption: 'Thuận tiện đón tiếp ông bà và khách mời gia đình nội ngoại',
  },
]

const COMMITMENT_POINTS = [
  {
    title: '6 Phòng VIP & 4 Hội trường',
    desc: '10 không gian riêng biệt tại Tầng 1 và Tầng 5 – 7, đáp ứng từ 1 bàn gia đình đến tiệc lớn trên 50 khách.',
  },
  {
    title: 'Ưu đãi ghi rõ điều kiện',
    desc: 'Decor tặng từ bill 6.000.000đ trở lên (chưa bao gồm thuế VAT), tặng Chú hề hoạt náo (từ 6 bàn) và miễn phí mang rượu nấu, rượu ngâm.',
  },
  {
    title: 'Minh bạch đánh giá thật',
    desc: 'Toàn bộ nhận xét công khai của thực khách được xem trực tiếp trên Google Maps & Fanpage chính thức của Lưu Gia Palace.',
  },
]

export default function TestimonialsPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="KHÁCH HÀNG & ĐÁNH GIÁ XÁC THỰC"
        title="Đánh giá công khai từ khách hàng tại Lưu Gia Palace"
        subtitle="Xem nhận xét thực tế của các gia đình trên Google Maps & Fanpage chính thức, cùng hình ảnh không gian phòng tiệc thực tế tại 35 Nguyễn Đức Cảnh, Hải Phòng."
        backgroundImage="/photos/spaces/vip-room-1.webp"
        breadcrumbs={[{ label: 'Đánh giá' }]}
      />

      {/* 3 Cam kết minh bạch — không dùng số liệu chưa có nguồn xác thực */}
      <section className="py-12 bg-editorial-cream border-b border-stone-200/80">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMMITMENT_POINTS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-white p-6 border border-stone-200/70 space-y-2"
            >
              <p className="inline-flex items-center gap-2 font-serif text-xl font-semibold text-palace-green">
                <FiCheckCircle className="w-4 h-4 text-palace-emerald shrink-0" />
                <span>{item.title}</span>
              </p>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Banner dẫn tới đánh giá thật trên Google Maps & Fanpage */}
      <FeedbackBannerSection />

      {/* Không gian tổ chức thực tế tại Lưu Gia Palace */}
      <section className="py-18 lg:py-22 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
                [ KHÔNG GIAN THỰC TẾ ]
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
                Hình ảnh phòng tiệc tại 35 Nguyễn Đức Cảnh
              </h2>
            </div>
            <Link
              to="/lien-he"
              className="px-6 py-3 rounded-lg bg-palace-emerald hover:bg-palace-green text-white text-sm font-semibold transition-colors self-start sm:self-auto"
            >
              Đặt lịch khảo sát phòng trực tiếp
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REAL_SPACE_HIGHLIGHTS.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl overflow-hidden border border-stone-200/80 bg-white shadow-xs flex flex-col"
              >
                <div className="h-56 overflow-hidden bg-stone-100">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="font-serif text-xl font-semibold text-palace-green">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-2xl bg-editorial-gray border border-stone-200/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-stone-900">
                Bạn đã từng tổ chức tiệc tại Lưu Gia Palace?
              </p>
              <p className="text-xs sm:text-sm text-stone-600">
                Chia sẻ trải nghiệm thực tế của gia đình trên Google Maps để giúp các bố mẹ khác dễ
                dàng lựa chọn.
              </p>
            </div>
            <a
              href={BRAND_INFO.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-lg bg-palace-dark hover:bg-palace-green text-palace-gold text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shrink-0 self-start sm:self-auto transition-colors"
            >
              <FiMapPin className="w-4 h-4" />
              <span>Mở Google Maps Lưu Gia Palace</span>
              <FiExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
