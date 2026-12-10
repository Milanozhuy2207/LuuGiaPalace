import { FiGift } from 'react-icons/fi'
import { HERO_SLIDES } from '../../data/mockData'

export default function HeroSliderSection() {
  // TODO [LOGIC - FEN]: Dùng useState + useEffect setInterval(5000ms) để tự động chuyển slide
  // giữa HERO_SLIDES[activeIndex] và xử lý khi người dùng bấm vào các nút chấm tròn bên dưới.
  const activeSlide = HERO_SLIDES[0]

  return (
    <section className="relative w-full h-[460px] sm:h-[600px] lg:h-[740px] overflow-hidden bg-palace-dark">
      {/* Ảnh kiến trúc sảnh tiệc tràn viền không chữ đè (Chuẩn Lạc Hồng Palace) */}
      <img
        src={activeSlide.image}
        alt={activeSlide.caption}
        className="w-full h-full object-cover object-center"
      />

      {/* Lớp phủ chân ảnh rất nhẹ để làm rõ chấm phân trang */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/45 pointer-events-none" />

      {/* Nhãn ưu đãi tinh tế phía trên */}
      <div className="absolute top-6 inset-x-0 flex justify-center px-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/92 backdrop-blur-sm shadow-md text-[11.5px] sm:text-xs font-semibold text-palace-green">
          <FiGift className="w-4 h-4 text-palace-gold shrink-0" />
          <span>
            Ưu đãi tiệc: Free Decor 0 Đồng (tổng bill chưa thuế từ 6tr) · Tặng Chú hề hoạt náo (từ
            ≥ 6 bàn)
          </span>
        </div>
      </div>

      {/* 5 chấm chuyển Slide tối giản ở chính giữa đáy ảnh */}
      <div className="absolute bottom-7 inset-x-0 flex items-center justify-center gap-2.5">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Chuyển đến ảnh ${idx + 1}`}
            className={`rounded-full transition-all cursor-pointer ${
              idx === 0
                ? 'w-3 h-3 bg-palace-emerald ring-2 ring-white'
                : 'w-2.5 h-2.5 bg-white/75 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
