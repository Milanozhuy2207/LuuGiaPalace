import { HiStar } from 'react-icons/hi2'
import { Link } from 'react-router-dom'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import FeedbackBannerSection from '../../components/home/FeedbackBannerSection'
import { MOCK_REVIEWS } from '../../data/mockData'

const STORY_PHOTOS = ['/assets/decor/decor-01.jpg', '/assets/decor/decor-05.jpg', '/assets/decor/decor-07.jpg']

export default function TestimonialsPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="CUSTOMER STORIES · PHẢN HỒI"
        title="Cảm nhận thực tế từ các gia đình & doanh nghiệp"
        subtitle="Niềm vui của các bé trong ngày thôi nôi và sự hài lòng của quý khách hàng là thước đo chất lượng phục vụ tại Lưu Gia Palace."
        backgroundImage="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1920&q=80"
        breadcrumbs={[{ label: 'Khách hàng' }]}
      />

      {/* Chỉ số hài lòng */}
      <section className="py-10 bg-editorial-cream border-b border-stone-200/80">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="rounded-xl bg-white p-6 border border-stone-200/70">
            <p className="font-serif text-4xl font-bold text-palace-green">4.9 / 5</p>
            <p className="mt-1 text-xs font-medium text-stone-600">
              Điểm đánh giá trung bình về không gian &amp; món ăn
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 border border-stone-200/70">
            <p className="font-serif text-4xl font-bold text-palace-green">500+</p>
            <p className="mt-1 text-xs font-medium text-stone-600">
              Tiệc thôi nôi, sinh nhật &amp; hội nghị tổ chức mỗi năm
            </p>
          </div>
          <div className="rounded-xl bg-white p-6 border border-stone-200/70">
            <p className="font-serif text-4xl font-bold text-palace-green">100%</p>
            <p className="mt-1 text-xs font-medium text-stone-600">
              Cam kết minh bạch gói Decor 0 Đồng không phát sinh
            </p>
          </div>
        </div>
      </section>

      {/* Banner Feedback Carousel nổi bật */}
      <FeedbackBannerSection />

      {/* Lưới đầy đủ các đánh giá kèm ảnh thực tế */}
      <section className="py-18 lg:py-22 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
                [ ĐÁNH GIÁ TIÊU BIỂU ]
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
                Khoảnh khắc thực tế của khách hàng Lưu Gia
              </h2>
            </div>
            <Link
              to="/lien-he"
              className="px-6 py-3 rounded-lg bg-palace-emerald hover:bg-palace-green text-white text-sm font-semibold transition-colors self-start sm:self-auto"
            >
              Đặt tiệc cho gia đình bạn
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_REVIEWS.map((item, idx) => (
              <article
                key={item.id}
                className="rounded-2xl overflow-hidden border border-stone-200/80 bg-white shadow-xs flex flex-col"
              >
                <div className="h-52 overflow-hidden bg-stone-100">
                  <img
                    src={STORY_PHOTOS[idx % STORY_PHOTOS.length]}
                    alt={item.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center text-palace-gold">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <HiStar key={i} className="w-4 h-4" />
                      ))}
                    </div>
                    <p className="text-sm text-stone-700 leading-relaxed italic">“{item.quote}”</p>
                  </div>
                  <div className="pt-3 border-t border-stone-100">
                    <p className="text-sm font-semibold text-palace-green">{item.author}</p>
                    <p className="text-xs text-stone-500">{item.context}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
