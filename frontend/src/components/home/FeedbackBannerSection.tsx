import { FiExternalLink, FiMapPin, FiMessageCircle } from 'react-icons/fi'
import { BRAND_INFO } from '../../data/mockData'

export default function FeedbackBannerSection() {
  return (
    <section
      id="phan-hoi"
      className="relative py-20 lg:py-24 bg-palace-dark text-white overflow-hidden"
    >
      <img
        src="/photos/spaces/vip-room-2.webp"
        alt="Không gian tổ chức tiệc gia đình tại Lưu Gia Palace Hải Phòng"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-palace-dark/94 via-palace-dark/86 to-palace-dark/92" />

      <div className="relative max-w-[1100px] mx-auto px-6 lg:px-10 space-y-6">
        <div>
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-palace-gold">
            [ ĐÁNH GIÁ XÁC THỰC ]
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-[42px] font-medium text-white">
            Xem đánh giá thực tế từ khách hàng đã tổ chức tiệc
          </h2>
        </div>

        <p className="text-sm sm:text-base text-stone-200 leading-relaxed max-w-3xl">
          Để đảm bảo tính trung thực và tôn trọng quyền riêng tư của từng gia đình theo Luật Bảo vệ
          quyền lợi người tiêu dùng &amp; Luật 91/2025/QH15, Lưu Gia Palace chỉ dẫn trực tiếp tới
          các đánh giá công khai trên <strong>Google Maps</strong> và{' '}
          <strong>Fanpage chính thức</strong>, không sử dụng lời nhận xét mô phỏng.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3.5">
          <a
            href={BRAND_INFO.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-full bg-palace-gold hover:bg-[#e1bd48] text-palace-dark text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors shadow-md"
          >
            <FiMapPin className="w-4 h-4" />
            <span>Xem đánh giá trên Google Maps</span>
            <FiExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={BRAND_INFO.facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/25 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <FiMessageCircle className="w-4 h-4 text-palace-gold" />
            <span>Xem phản hồi trên Fanpage Lưu Gia</span>
            <FiExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
