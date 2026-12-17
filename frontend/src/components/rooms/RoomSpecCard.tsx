import { FiZoomIn } from 'react-icons/fi'
import { LuCrown } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { getRoomSpecs, type RoomItem } from '../../data/mockData'

function BanquetIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <circle cx="24" cy="24" r="11" />
      <rect x="20" y="5" width="8" height="4" rx="1.5" />
      <rect x="20" y="39" width="8" height="4" rx="1.5" />
      <rect x="5" y="20" width="4" height="8" rx="1.5" />
      <rect x="39" y="20" width="4" height="8" rx="1.5" />
      <rect x="9.5" y="9.5" width="5.5" height="4" rx="1.2" transform="rotate(-45 9.5 9.5)" />
      <rect x="34.5" y="13.5" width="5.5" height="4" rx="1.2" transform="rotate(45 34.5 13.5)" />
      <rect x="9.5" y="38.5" width="5.5" height="4" rx="1.2" transform="rotate(-135 9.5 38.5)" />
      <rect x="38.5" y="34.5" width="5.5" height="4" rx="1.2" transform="rotate(135 38.5 34.5)" />
    </svg>
  )
}

function ClassroomIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <rect x="8" y="6" width="32" height="14" rx="1.5" />
      <line x1="12" y1="20" x2="36" y2="20" />
      {[12, 24, 36].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="27" r="2.6" />
          <path d={`M${cx - 4} 34c0-2.2 1.8-3.5 4-3.5s4 1.3 4 3.5`} />
          <circle cx={cx} cy="38" r="2.2" />
          <path d={`M${cx - 3.5} 43.5c0-1.8 1.5-2.8 3.5-2.8s3.5 1 3.5 2.8`} />
        </g>
      ))}
    </svg>
  )
}

function TheaterIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <rect x="6" y="7" width="36" height="28" rx="1.5" />
      <path d="M6 12c6 0 9 5 9 11s-3 10-9 12" />
      <path d="M42 12c-6 0-9 5-9 11s3 10 9 12" />
      <path d="M6 12c6 3 12 3 18 0 6 3 12 3 18 0" />
      <line x1="6" y1="40" x2="42" y2="40" />
      <circle cx="16" cy="30" r="2" />
      <circle cx="24" cy="30" r="2" />
      <circle cx="32" cy="30" r="2" />
    </svg>
  )
}

function UShapeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <path d="M13 10h6v20h10V10h6v26H13V10z" />
      <line x1="8" y1="13" x2="10.5" y2="13" />
      <line x1="8" y1="20" x2="10.5" y2="20" />
      <line x1="8" y1="27" x2="10.5" y2="27" />
      <line x1="8" y1="33" x2="10.5" y2="33" />
      <line x1="37.5" y1="13" x2="40" y2="13" />
      <line x1="37.5" y1="20" x2="40" y2="20" />
      <line x1="37.5" y1="27" x2="40" y2="27" />
      <line x1="37.5" y1="33" x2="40" y2="33" />
      <line x1="17" y1="39.5" x2="17" y2="42" />
      <line x1="24" y1="39.5" x2="24" y2="42" />
      <line x1="31" y1="39.5" x2="31" y2="42" />
    </svg>
  )
}

interface RoomSpecCardProps {
  room: RoomItem
  activeImage?: string
  variant?: 'hero' | 'compact'
  showPhoto?: boolean
  onZoomClick?: () => void
  linkToDetail?: boolean
}

export default function RoomSpecCard({
  room,
  activeImage,
  variant = 'hero',
  showPhoto = true,
  onZoomClick,
  linkToDetail = false,
}: RoomSpecCardProps) {
  const specs = getRoomSpecs(room)
  const isHero = variant === 'hero'
  const displayImage = activeImage ?? room.coverImage
  const capacityShortLabel =
    room.category === 'hall'
      ? room.minCapacity > 50
        ? 'Trên 50 khách'
        : 'Dưới 50 khách'
      : `${room.maxCapacity} khách`

  const specRows = [
    { label: 'Diện tích', value: specs.area },
    { label: 'Kích thước', value: specs.dimensions },
    { label: 'Chiều cao', value: specs.ceilingHeight },
    {
      label: room.category === 'hall' ? 'Phân giải màn LED' : 'Màn hình / TV',
      value: specs.ledResolution,
    },
    {
      label: room.category === 'hall' ? 'Kích thước màn LED' : 'Khung Backdrop',
      value: specs.ledSize,
    },
    { label: 'Sân khấu', value: specs.stageSize },
  ]

  const layoutItems = [
    { label: 'Bàn tròn', value: specs.layouts.banquet, Icon: BanquetIcon },
    { label: 'Lớp học', value: specs.layouts.classroom, Icon: ClassroomIcon },
    { label: 'Rạp hát', value: specs.layouts.theater, Icon: TheaterIcon },
    { label: 'Chữ U', value: specs.layouts.uShape, Icon: UShapeIcon },
  ]

  const cardBody = (
    <div
      className={`overflow-hidden rounded-2xl shadow-xl border border-[#1d6548]/30 bg-[#124b35] ${
        linkToDetail ? 'group hover:shadow-2xl transition-shadow' : ''
      }`}
    >
      {/* 1. Ảnh thực tế của phòng / sảnh (ẩn trên lưới so sánh nhiều phòng để tránh lặp lại ảnh) */}
      {showPhoto && (
        <div
          className={`relative overflow-hidden bg-stone-900 ${
            isHero ? 'h-[300px] sm:h-[400px]' : 'aspect-[16/10]'
          }`}
        >
          <img
            src={displayImage}
            alt={room.name}
            onClick={onZoomClick}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              onZoomClick ? 'cursor-zoom-in' : ''
            } ${linkToDetail ? 'group-hover:scale-105' : ''}`}
          />

          {/* Crest Lưu Gia Palace góc trên phải giống ảnh mẫu */}
          <div
            className={`absolute top-0 right-4 bg-[#14523a]/95 border-x border-b border-[#D4AF37]/50 rounded-b-lg shadow-lg text-center ${
              isHero ? 'px-3 py-2' : 'px-2.5 py-1.5'
            }`}
          >
            <LuCrown
              className={`mx-auto text-[#F0DA8B] ${isHero ? 'w-4 h-4' : 'w-3.5 h-3.5'}`}
            />
            <p
              className={`font-serif font-semibold tracking-wider text-[#F0DA8B] leading-tight mt-0.5 ${
                isHero ? 'text-[9.5px]' : 'text-[8px]'
              }`}
            >
              LƯU GIA PALACE
            </p>
          </div>

          {/* Nút phóng to ảnh khi ở trang chi tiết */}
          {isHero && onZoomClick && (
            <button
              type="button"
              onClick={onZoomClick}
              className="absolute bottom-7 right-4 px-3 py-1.5 rounded-full bg-black/65 hover:bg-black/80 text-white text-xs font-medium inline-flex items-center gap-1.5 backdrop-blur-xs cursor-pointer z-10"
            >
              <FiZoomIn className="w-3.5 h-3.5 text-[#F0DA8B]" />
              <span>Phóng to</span>
            </button>
          )}

          {/* Dải ruy băng lụa xanh ngọc ngăn cách ảnh và bảng thông số */}
          <svg
            viewBox="0 0 1200 72"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute -bottom-[1px] inset-x-0 w-full h-9 sm:h-12 pointer-events-none"
          >
            <defs>
              <linearGradient id={`ribbon-${room.id}-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1b7b57" />
                <stop offset="28%" stopColor="#27996e" />
                <stop offset="50%" stopColor="#155d42" />
                <stop offset="75%" stopColor="#2ca175" />
                <stop offset="100%" stopColor="#14523a" />
              </linearGradient>
            </defs>
            <path
              d="M0,18 C220,58 460,52 680,26 C880,2 1040,12 1200,34 L1200,72 L0,72 Z"
              fill="#14523a"
            />
            <path
              d="M0,12 C210,54 470,48 700,20 C900,-4 1060,8 1200,28 L1200,44 C1040,22 880,14 680,36 C460,60 220,66 0,28 Z"
              fill={`url(#ribbon-${room.id}-${variant})`}
              opacity="0.95"
            />
          </svg>
        </div>
      )}

      {/* 2. Khối thông số Xanh Ngọc Hoàng Gia (giống ảnh mẫu Lạc Hồng Palace) */}
      <div
        className={`bg-gradient-to-b from-[#14523a] via-[#124833] to-[#0d3928] text-white ${
          isHero
            ? 'px-5 sm:px-8 pt-3 pb-7 sm:pb-8'
            : showPhoto
              ? 'px-4 sm:px-5 pt-2.5 pb-5'
              : 'px-4 sm:px-6 py-4 sm:py-5'
        }`}
      >
        {/* Khi ở danh sách So sánh nhanh (showPhoto=false): gắn 1 ảnh thumbnail nhỏ của chính phòng đó ở đầu thẻ */}
        {!showPhoto ? (
          <div className="flex items-center gap-3.5 pb-3.5 border-b border-white/15">
            <div className="w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden border border-[#D4AF37]/50 shadow-md shrink-0 bg-stone-900">
              <img
                src={displayImage}
                alt={room.name}
                loading="lazy"
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  linkToDetail ? 'group-hover:scale-105' : ''
                }`}
              />
            </div>
            <div className="min-w-0 flex-1 text-left">
              <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#E8D28A]">
                TẦNG {room.floor} · {room.category === 'hall' ? 'HỘI TRƯỜNG TIỆC' : 'PHÒNG VIP RIÊNG'}
              </p>
              <h2 className="mt-0.5 font-serif text-lg sm:text-[22px] font-medium tracking-wide text-white leading-snug truncate">
                <span className="uppercase">{room.name}</span>{' '}
                <span className="font-sans font-light text-[#E8D28A] text-xs sm:text-sm">
                  ({capacityShortLabel})
                </span>
              </h2>
              <p className="mt-0.5 text-[11px] text-white/75 line-clamp-1">{room.tagline}</p>
            </div>
          </div>
        ) : (
          /* Tiêu đề chính giữa khi có ảnh lớn ở trên: Tầng X - TÊN PHÒNG (X khách) */
          <div className="text-center">
            <h2
              className={`font-serif font-normal tracking-wide text-white ${
                isHero ? 'text-2xl sm:text-[34px]' : 'text-lg sm:text-[22px]'
              }`}
            >
              Tầng {room.floor} - <span className="uppercase">{room.name}</span>{' '}
              <span
                className={`font-sans font-light text-[#E8D28A] ${
                  isHero ? 'text-lg sm:text-2xl' : 'text-xs sm:text-sm'
                }`}
              >
                ({capacityShortLabel})
              </span>
            </h2>
          </div>
        )}

        {/* 2 cột: THÔNG TIN SẢNH & LAYOUT */}
        <div
          className={`grid grid-cols-1 ${
            isHero ? 'md:grid-cols-12 gap-7 mt-6' : 'sm:grid-cols-12 gap-4 mt-4'
          }`}
        >
          {/* Cột trái: THÔNG TIN SẢNH / PHÒNG */}
          <div className={isHero ? 'md:col-span-6' : 'sm:col-span-6'}>
            <p
              className={`font-semibold tracking-[0.12em] uppercase text-white/95 border-b border-white/15 pb-1.5 ${
                isHero ? 'text-xs sm:text-[13px] mb-3' : 'text-[10.5px] mb-2'
              }`}
            >
              {room.category === 'hall' ? 'THÔNG TIN SẢNH' : 'THÔNG TIN PHÒNG'}
            </p>

            <dl className={isHero ? 'space-y-1.5' : 'space-y-1'}>
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className={`flex items-baseline justify-between gap-3 ${
                    isHero ? 'text-xs sm:text-[13.5px]' : 'text-[11px]'
                  }`}
                >
                  <dt className="text-white/80 font-light">{row.label}</dt>
                  <dd className="text-[#F0DA8B] font-semibold tabular-nums text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Cột phải: LAYOUT (Tính theo số lượng khách) */}
          <div className={isHero ? 'md:col-span-6' : 'sm:col-span-6'}>
            <p
              className={`font-semibold tracking-[0.12em] uppercase text-white/95 border-b border-white/15 pb-1.5 flex flex-wrap items-baseline gap-1.5 ${
                isHero ? 'text-xs sm:text-[13px] mb-3.5' : 'text-[10.5px] mb-2.5'
              }`}
            >
              <span>LAYOUT</span>
              <span className="normal-case tracking-normal font-light text-white/75 text-[10px] sm:text-[11px]">
                (Tính theo số lượng khách)
              </span>
            </p>

            <div className={`grid grid-cols-2 ${isHero ? 'gap-x-4 gap-y-5' : 'gap-x-2.5 gap-y-3'}`}>
              {layoutItems.map(({ label, value, Icon }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <Icon
                    className={`text-white/80 shrink-0 ${
                      isHero ? 'w-10 h-10 sm:w-11 sm:h-11' : 'w-7 h-7 sm:w-8 sm:h-8'
                    }`}
                  />
                  <div className="min-w-0">
                    <p
                      className={`text-white/85 leading-tight ${
                        isHero ? 'text-xs sm:text-[13px]' : 'text-[10.5px]'
                      }`}
                    >
                      {label}
                    </p>
                    <p
                      className={`font-semibold text-[#F0DA8B] tabular-nums leading-tight mt-0.5 ${
                        isHero ? 'text-2xl sm:text-[30px]' : 'text-base sm:text-xl'
                      }`}
                    >
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  if (linkToDetail) {
    return (
      <Link to={`/rooms/${room.slug}`} className="block focus:outline-none">
        {cardBody}
      </Link>
    )
  }

  return cardBody
}
