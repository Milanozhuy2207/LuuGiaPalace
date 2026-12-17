import { useEffect, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiX, FiZoomIn } from 'react-icons/fi'
import { HiStar } from 'react-icons/hi2'
import { Link } from 'react-router-dom'
import { BRAND_INFO } from '../../data/mockData'

const BENTO_IMAGES = [
  {
    src: '/photos/spaces/vip-room-1.webp',
    alt: 'Không gian phòng tiệc tường xanh phào vàng thực tế tại Lưu Gia Palace',
    caption: 'Phòng tiệc tường xanh phào vàng & đèn chùm cổ điển đặc trưng Lưu Gia Palace',
  },
  {
    src: '/photos/spaces/vip-room-2.webp',
    alt: 'Góc Decor sinh nhật dưới đèn chùm pha lê & cửa kính view thành phố',
    caption: 'Sảnh sự kiện view kính toàn cảnh Hải Phòng lung linh ánh đèn chùm pha lê',
  },
  {
    src: '/photos/spaces/vip-room-4.webp',
    alt: 'Trang trí tiệc thôi nôi bé trai view phố đêm Hải Phòng',
    caption: 'Decor tặng từ bill 6.000.000đ trở lên (chưa bao gồm thuế VAT)',
  },
]

export default function IntroBentoSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  useEffect(() => {
    if (lightboxIdx === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % BENTO_IMAGES.length))
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev - 1 + BENTO_IMAGES.length) % BENTO_IMAGES.length,
        )
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIdx])

  return (
    <section id="gioi-thieu" className="py-18 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Cột trái (~45% = 5 cột) */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-palace-emerald">
            [ PARTY · VIP · EVENT ]
          </p>

          <h2 className="font-serif text-4xl sm:text-[46px] leading-[1.15] font-medium text-stone-900">
            Dịch vụ tổ chức tiệc sinh nhật, thôi nôi &amp; hội nghị
          </h2>

          <div className="w-16 h-[2px] bg-palace-emerald" />

          <p className="text-[15px] leading-relaxed text-stone-600">
            Tọa lạc tại trung tâm phố Nguyễn Đức Cảnh, <strong>Lưu Gia Palace</strong> sở hữu tổ hợp{' '}
            <strong>6 Phòng VIP riêng tư và 4 Hội trường (10 không gian)</strong> tại{' '}
            <strong>Tầng 1 và Tầng 5 – 7</strong> với sức chứa linh hoạt từ phòng VIP 6 khách đến
            hội trường lớn trên 50 khách. Đặc
            biệt tặng trọn gói trang trí <strong>Decor 0 Đồng</strong> (từ bill 6.000.000đ trở lên,
            chưa bao gồm thuế VAT) và tặng <strong>Chú hề hoạt náo</strong> vui nhộn cho tiệc từ 6 bàn trở lên.
          </p>

          <ul className="space-y-3 pt-1 text-[14.5px] font-medium text-stone-800">
            <li className="flex items-start gap-3">
              <HiStar className="w-5 h-5 text-palace-gold shrink-0 mt-0.5" />
              <span>
                Hotline đặt tiệc: {BRAND_INFO.hotlinePrimary} – {BRAND_INFO.hotlineSecondary}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <HiStar className="w-5 h-5 text-palace-gold shrink-0 mt-0.5" />
              <span>Giờ mở cửa: {BRAND_INFO.openHours}</span>
            </li>
            <li className="flex items-start gap-3">
              <HiStar className="w-5 h-5 text-palace-gold shrink-0 mt-0.5" />
              <span>Địa chỉ: {BRAND_INFO.address}</span>
            </li>
          </ul>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              to="/lien-he"
              className="inline-flex items-center justify-center px-7 py-3 rounded-lg bg-palace-emerald text-white text-sm font-semibold hover:bg-palace-green transition-colors shadow-sm"
            >
              Liên hệ ngay
            </Link>
            <Link
              to="/decor-0-dong"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-palace-gold/60 bg-editorial-cream text-palace-green text-sm font-semibold hover:border-palace-emerald transition-colors"
            >
              Xem mẫu Decor 0 Đồng
            </Link>
          </div>
        </div>

        {/* Cột phải (~55% = 7 cột): Bento 3 ảnh thực tế có Lightbox */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Ảnh lớn bên trái */}
          <button
            type="button"
            onClick={() => setLightboxIdx(0)}
            className="relative overflow-hidden rounded-2xl shadow-lg h-[360px] sm:h-[516px] group cursor-zoom-in text-left"
          >
            <img
              src={BENTO_IMAGES[0].src}
              alt={BENTO_IMAGES[0].alt}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-palace-dark/80 via-palace-dark/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-14 text-white">
              <p className="text-[10.5px] font-semibold uppercase tracking-widest text-palace-gold">
                Tầng 1 &amp; Tầng 5 – 7
              </p>
              <p className="text-sm font-medium leading-snug">
                Không gian tiệc sang trọng chuẩn Hoàng gia
              </p>
            </div>
            <span className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-palace-emerald transition-colors">
              <FiZoomIn className="w-4 h-4" />
            </span>
          </button>

          {/* 2 ảnh ngang xếp chồng bên phải */}
          <div className="grid grid-rows-2 gap-5 h-[420px] sm:h-[516px]">
            {BENTO_IMAGES.slice(1).map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setLightboxIdx(i + 1)}
                className="relative overflow-hidden rounded-2xl shadow-lg group cursor-zoom-in text-left"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/45 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <FiZoomIn className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox phóng to ảnh Bento */}
      {lightboxIdx !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-6">
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Đóng ảnh phóng to"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <FiX className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIdx((lightboxIdx - 1 + BENTO_IMAGES.length) % BENTO_IMAGES.length)
            }
            aria-label="Ảnh trước"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-palace-emerald text-white flex items-center justify-center cursor-pointer"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>

          <img
            src={BENTO_IMAGES[lightboxIdx].src}
            alt={BENTO_IMAGES[lightboxIdx].alt}
            className="max-h-[82vh] max-w-[88vw] rounded-xl object-contain shadow-2xl"
          />

          <button
            type="button"
            onClick={() => setLightboxIdx((lightboxIdx + 1) % BENTO_IMAGES.length)}
            aria-label="Ảnh tiếp theo"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-palace-emerald text-white flex items-center justify-center cursor-pointer"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>

          <div className="mt-4 text-center space-y-1">
            <p className="text-xs sm:text-sm text-white font-medium">
              {BENTO_IMAGES[lightboxIdx].caption}
            </p>
            <p className="text-[11px] text-palace-gold">
              Ảnh {lightboxIdx + 1} / {BENTO_IMAGES.length} · Bấm ESC để đóng
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
