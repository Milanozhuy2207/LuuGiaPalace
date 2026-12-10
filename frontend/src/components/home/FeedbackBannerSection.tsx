import { HiStar } from 'react-icons/hi2'

export default function FeedbackBannerSection() {
  // TODO [LOGIC - FEN]: Có thể chuyển thành mảng REVIEWS và cho phép bấm chấm tròn đổi lời nhận xét của khách hàng

  return (
    <section
      id="phan-hoi"
      className="relative py-20 lg:py-24 bg-palace-dark text-white overflow-hidden"
    >
      {/* Ảnh nền sảnh tiệc phủ lớp tối trầm sang trọng (Chuẩn Lạc Hồng Palace) */}
      <img
        src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=80"
        alt="Khách hàng đánh giá Lưu Gia Palace"
        className="absolute inset-0 w-full h-full object-cover opacity-22"
      />
      <div className="absolute inset-0 bg-palace-dark/80" />

      <div className="relative max-w-[1100px] mx-auto px-6 lg:px-10 space-y-6">
        <p className="text-xs font-medium tracking-[0.24em] uppercase text-palace-gold">
          [ FEEDBACK ]
        </p>
        <h2 className="font-serif text-3xl sm:text-[40px] font-medium text-white">
          Phản hồi khách hàng
        </h2>

        <blockquote className="font-serif italic text-xl sm:text-[27px] leading-relaxed text-stone-100 max-w-4xl">
          “Gia đình mình đặt tiệc thôi nôi 8 bàn tại Đại sảnh HTL Tầng 5 Lưu Gia Palace, ai đến cũng
          khen không gian đèn chùm sang trọng, view kính nhìn xuống phố cực đẹp. Đồ ăn hải sản lên
          nóng hổi đầy đặn, đặc biệt được tặng miễn phí trọn bộ phông Decor in tên bé và chú hề vặn
          bóng nên các bé thích mê!”
        </blockquote>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <div className="flex items-center text-palace-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <HiStar key={i} className="w-4 h-4" />
            ))}
          </div>
          <span className="text-sm font-semibold text-palace-gold">Chị Nguyễn Minh Trang</span>
          <span className="text-xs text-stone-400">
            · Khách đặt tiệc thôi nôi 8 bàn tại Hội Trường Lớn HTL (Tầng 5)
          </span>
        </div>

        {/* Chấm phân trang */}
        <div className="pt-4 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-palace-emerald" />
          <span className="w-2 h-2 rounded-full bg-white/40" />
          <span className="w-2 h-2 rounded-full bg-white/40" />
        </div>
      </div>
    </section>
  )
}
