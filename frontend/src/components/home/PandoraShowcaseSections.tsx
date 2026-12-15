import { useState } from 'react'
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { BRAND_INFO } from '../../data/mockData'

const HALL_STRIPS = [
  {
    id: 'grand-halls',
    eyebrow: 'TẦNG 5 & TẦNG 7 · ĐẠI SẢNH SỰ KIỆN',
    title: 'Hệ thống Hội Trường Lớn',
    capacity: '60 – 300 khách (6 – 30 bàn)',
    summary:
      'Đại sảnh đèn chùm pha lê tầm nhìn kính thành phố, sân khấu màn LED lớn chiếu hành trình bé và không gian rộng cho chú hề hoạt náo.',
    image: '/assets/spaces/hall-grand-1.jpg',
    to: '/rooms/hoi-truong-lon-htl',
    cta: 'Xem thông số & chọn Decor',
  },
  {
    id: 'medium-halls',
    eyebrow: 'TẦNG 5 & TẦNG 7 · SẢNH TIỆC ẤM CÚNG',
    title: 'Hệ thống Hội Trường Nhỏ',
    capacity: '30 – 50 khách (3 – 5 bàn)',
    summary:
      'Không gian tiệc vừa vặn được các bố mẹ lựa chọn nhiều nhất cho tiệc thôi nôi, sinh nhật gia đình cần sân khấu và góc chụp ảnh sáng đẹp.',
    image: '/assets/spaces/hall-stage-2.jpg',
    to: '/rooms/hoi-truong-nho-htn',
    cta: 'Xem thông số & chọn Decor',
  },
  {
    id: 'vip-rooms',
    eyebrow: 'TẦNG 1 & TẦNG 6 · 6 PHÒNG VIP RIÊNG TƯ',
    title: 'Hệ thống Phòng VIP V1 – V7',
    capacity: '6 – 20 khách (1 – 3 bàn)',
    summary:
      'Phòng VIP khép kín tường xanh phào vàng sang trọng, cách âm riêng tư, có góc dựng Backdrop sinh nhật trọn gói cho đại gia đình.',
    image: '/assets/spaces/vip-room-4.jpg',
    to: '/he-thong-phong',
    cta: 'Khám phá đủ 10 không gian',
  },
]

const SERVICE_SLIDES = [
  {
    id: 'about',
    title: 'GIỚI THIỆU',
    subtitle: 'LƯU GIA PALACE · 35 NGUYỄN ĐỨC CẢNH',
    description:
      'Trung tâm tổ chức tiệc thôi nôi, sinh nhật bé và tiệc gia đình sang trọng bậc nhất tại trung tâm Hải Phòng với 10 không gian riêng biệt trên Tầng 1 và Tầng 5 – 7.',
    image: '/assets/spaces/hall-chandelier-3.jpg',
    to: '/gioi-thieu',
    cta: 'Xem câu chuyện Lưu Gia',
  },
  {
    id: 'birthday',
    title: 'TIỆC THÔI NÔI & SINH NHẬT',
    subtitle: 'BỐ MẸ CHỈ CẦN ĐẾN DỰ',
    description:
      'Trọn gói từ phòng riêng, sân khấu in tên bé, phông bóng Gallery đến chú hề hoạt náo vặn bóng & dẫn nghi thức bốc đồ thôi nôi đầy cảm xúc.',
    image: '/assets/decor/decor-01.jpg',
    to: '/he-thong-phong',
    cta: 'Chọn phòng & mẫu Decor',
  },
  {
    id: 'culinary',
    title: 'THỰC ĐƠN HẢI SẢN',
    subtitle: 'HƠN 100 MÓN ĐẶC SẢN HẢI PHÒNG',
    description:
      'Hải sản tươi sống chế biến nóng trực tiếp tại bếp Lưu Gia, cân bằng hoàn hảo giữa món đãi khách sang trọng và thực đơn riêng các bé yêu thích.',
    image: '/assets/spaces/food-seafood-1.jpg',
    to: '/thuc-don',
    cta: 'Khám phá Thực đơn',
  },
  {
    id: 'reviews',
    title: 'CẢM NHẬN PHỤ HUYNH',
    subtitle: 'HÀNG NGHÌN GIA ĐÌNH TIN CHỌN',
    description:
      'Lắng nghe chia sẻ thực tế từ các bố mẹ đã tổ chức tiệc đầy tháng, thôi nôi và sinh nhật cho bé tại Lưu Gia Palace Hải Phòng.',
    image: '/assets/decor/decor-05.jpg',
    to: '/khach-hang',
    cta: 'Xem đánh giá thực tế',
  },
]

export function PandoraHallsBand() {
  const [activeStripId, setActiveStripId] = useState(HALL_STRIPS[0].id)

  return (
    <section className="relative bg-[#061d15] text-white border-t border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Thanh dọc bên trái chuẩn chữ dọc vàng gold của Pandora */}
        <div className="lg:col-span-2 bg-[#051811] border-b lg:border-b-0 lg:border-r border-palace-gold/20 px-6 py-8 lg:py-12 flex lg:flex-col items-center justify-between lg:justify-center gap-4">
          <p className="font-serif text-xl sm:text-2xl lg:text-[28px] tracking-[0.26em] uppercase text-palace-gold lg:[writing-mode:vertical-rl] lg:rotate-180 whitespace-nowrap">
            PHÒNG TIỆC
          </p>
          <span className="text-[11px] tracking-[0.2em] uppercase text-stone-400 lg:mt-4 text-center">
            10 Không gian
          </span>
        </div>

        {/* 3 dải ảnh ngang xếp tầng tương tác hover/click chuẩn Pandora SẢNH TIỆC */}
        <div className="lg:col-span-10 divide-y divide-white/15">
          {HALL_STRIPS.map((strip) => {
            const isExpanded = activeStripId === strip.id
            return (
              <div
                key={strip.id}
                onMouseEnter={() => setActiveStripId(strip.id)}
                onClick={() => setActiveStripId(strip.id)}
                className={`relative overflow-hidden transition-all duration-500 cursor-pointer group ${
                  isExpanded ? 'min-h-[270px] sm:min-h-[300px]' : 'min-h-[185px] sm:min-h-[205px]'
                }`}
              >
                <img
                  src={strip.image}
                  alt={strip.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                    isExpanded ? 'scale-105 brightness-75' : 'scale-100 brightness-50'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#041710]/92 via-[#051f16]/72 to-[#041710]/35" />

                <div className="relative z-10 h-full px-6 sm:px-10 lg:px-14 lg:pr-24 py-7 sm:py-9 flex flex-col justify-center max-w-3xl">
                  <p className="text-[10.5px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-palace-gold">
                    {strip.eyebrow}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h2 className="font-serif text-2xl sm:text-4xl font-medium text-white">
                      {strip.title}
                    </h2>
                    <span className="text-xs sm:text-sm font-medium text-[#E8D28A]">
                      {strip.capacity}
                    </span>
                  </div>

                  <p
                    className={`mt-2.5 text-xs sm:text-sm text-stone-200/90 leading-relaxed max-w-xl transition-all duration-300 ${
                      isExpanded ? 'opacity-100 max-h-24' : 'opacity-80 line-clamp-1'
                    }`}
                  >
                    {strip.summary}
                  </p>

                  <div className="mt-4">
                    <Link
                      to={strip.to}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-palace-gold hover:bg-[#e1bd48] text-palace-dark text-xs font-bold tracking-wide transition-colors shadow-md"
                    >
                      <span>{strip.cta}</span>
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function PandoraServicesBand() {
  const [slideIdx, setSlideIdx] = useState(0)
  const current = SERVICE_SLIDES[slideIdx] ?? SERVICE_SLIDES[0]

  const handlePrev = () => {
    setSlideIdx((prev) => (prev - 1 + SERVICE_SLIDES.length) % SERVICE_SLIDES.length)
  }

  const handleNext = () => {
    setSlideIdx((prev) => (prev + 1) % SERVICE_SLIDES.length)
  }

  return (
    <section className="relative bg-[#072017] text-white border-t border-white/10 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px] lg:min-h-[620px]">
        {/* Cột ảnh lớn bên trái (~70%) chuẩn Pandora DỊCH VỤ */}
        <div className="lg:col-span-8 relative min-h-[340px] sm:min-h-[420px] lg:min-h-full overflow-hidden">
          {SERVICE_SLIDES.map((item, idx) => (
            <img
              key={item.id}
              src={item.image}
              alt={item.title}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                idx === slideIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-[#041710]/55 via-transparent to-[#072017]/65" />

          {/* Nhãn nổi góc trên trái giống "DỊCH VỤ" của Pandora */}
          <p className="absolute top-7 left-6 sm:left-10 z-10 font-serif text-xl sm:text-3xl tracking-[0.18em] uppercase text-palace-gold/90 drop-shadow">
            KHÁM PHÁ
          </p>

          {/* Mũi tên chuyển slide trái/phải */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Mục trước"
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-palace-gold hover:text-palace-dark text-white border border-white/30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Mục tiếp theo"
            className="lg:hidden absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-palace-gold hover:text-palace-dark text-white border border-white/30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Cột phải xanh ngọc đậm họa tiết hình thoi + thẻ nội dung trong mờ tràn ranh giới chuẩn Pandora */}
        <div className="lg:col-span-4 relative bg-[#061e16] flex items-center py-10 px-6 sm:px-10 lg:px-0 lg:pr-20">
          {/* Họa tiết lưới kim cương tinh tế */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(212,175,55,0.6) 1px, transparent 0)',
              backgroundSize: '26px 26px',
            }}
          />

          {/* Thẻ kính mờ tràn sang bên trái ảnh */}
          <div className="relative z-10 w-full lg:-ml-24 rounded-xl bg-[#051a13]/88 backdrop-blur-md border border-palace-gold/30 p-7 sm:p-9 shadow-2xl space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-stone-400">
                0{slideIdx + 1} / 0{SERVICE_SLIDES.length}
              </span>
              <div className="flex items-center gap-1.5">
                {SERVICE_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={s.title}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === slideIdx ? 'w-6 bg-palace-gold' : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-wide text-palace-gold">
              {current.title}
            </h2>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-white/90">
              {current.subtitle}
            </p>
            <p className="text-sm text-stone-200/90 leading-relaxed">{current.description}</p>

            <div className="pt-2 flex items-center justify-between gap-3">
              <Link
                to={current.to}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-palace-gold hover:bg-[#e1bd48] text-palace-dark text-xs sm:text-sm font-bold transition-colors shadow-md"
              >
                <span>{current.cta}</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Mục tiếp theo"
                className="hidden lg:flex w-10 h-10 rounded-full bg-white/10 hover:bg-palace-gold hover:text-palace-dark text-white border border-white/25 items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PandoraPromoBand() {
  return (
    <section className="relative min-h-[460px] lg:min-h-[520px] flex items-center overflow-hidden bg-[#051a13] border-t border-white/10">
      <img
        src="/assets/decor/decor-05.jpg"
        alt="Ưu đãi trọn gói tiệc thôi nôi & sinh nhật tại Lưu Gia Palace"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#041710]/94 via-[#051d15]/78 to-[#041710]/35" />

      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <div className="max-w-xl rounded-2xl bg-[#051b13]/82 backdrop-blur-md border border-palace-gold/35 p-7 sm:p-10 shadow-2xl space-y-5">
          <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-palace-gold">
            ƯU ĐÃI ĐẶC QUYỀN · KHÔNG PHỤ PHÍ
          </p>
          <h2 className="font-serif text-3xl sm:text-[42px] leading-tight font-medium text-white">
            Trọn gói Decor 0đ &amp; Quà tặng tiệc bé
          </h2>

          <ul className="space-y-2.5 text-sm text-stone-200 leading-relaxed">
            <li className="flex items-start gap-2.5">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-palace-gold shrink-0" />
              <span>{BRAND_INFO.promos.freeDecorRule}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-palace-gold shrink-0" />
              <span>{BRAND_INFO.promos.clownRule}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-palace-gold shrink-0" />
              <span>{BRAND_INFO.promos.corkageRule}</span>
            </li>
          </ul>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <Link
              to="/uu-dai"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-palace-gold hover:bg-[#e1bd48] text-palace-dark text-xs sm:text-sm font-bold transition-colors shadow-md"
            >
              <span>Xem chi tiết ưu đãi</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/lien-he"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/30 hover:border-palace-gold text-white hover:text-palace-gold text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Giữ ưu đãi ngay</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
