import { FiArrowLeft, FiCheckCircle, FiGift, FiLayers, FiUsers } from 'react-icons/fi'
import { Link, useParams } from 'react-router-dom'
import { MOCK_ROOMS, REAL_DECOR_GALLERY } from '../../data/mockData'

export default function RoomDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  // TODO [LOGIC - FEN]:
  // 1. Khi có Backend ở Giai đoạn 4, gọi API GET /api/rooms/:slug (nhớ gắn AbortController khi unmount/đổi slug!)
  // 2. Kết nối Form giữ lịch nhanh bên cột phải vào API POST /api/inquiries với roomCode được điền sẵn.
  const room = MOCK_ROOMS.find((r) => r.slug === slug) ?? MOCK_ROOMS[3]

  return (
    <div className="bg-white py-10 lg:py-14">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-200/80 text-xs sm:text-sm text-stone-500">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-palace-emerald">
              Trang chủ
            </Link>
            <span>/</span>
            <a href="/#he-thong-phong" className="hover:text-palace-emerald">
              Hệ thống 10 phòng
            </a>
            <span>/</span>
            <span className="text-stone-900 font-medium">
              {room.name} (Tầng {room.floor})
            </span>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-palace-emerald font-medium hover:underline"
          >
            <FiArrowLeft className="w-4 h-4" />
            Quay lại trang chủ
          </Link>
        </div>

        {/* Nội dung 2 cột: Chi tiết không gian (8 cột) + Form giữ lịch nhanh (4 cột) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Cột trái */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-palace-emerald/10 text-palace-emerald text-xs font-semibold uppercase tracking-wider">
                  TẦNG {room.floor} · {room.category === 'vip' ? 'PHÒNG VIP RIÊNG TƯ' : 'HỘI TRƯỜNG SỰ KIỆN'}
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-palace-gold/40 text-xs font-semibold">
                  Sức chứa: {room.capacityLabel}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-[42px] font-medium text-stone-900">
                {room.name} — Lưu Gia Palace Tầng {room.floor}
              </h1>
              <p className="text-[15px] leading-relaxed text-stone-600">{room.description}</p>
            </div>

            {/* Ảnh chính & bộ ảnh phụ */}
            <div className="space-y-3">
              <div className="overflow-hidden rounded-2xl h-[320px] sm:h-[420px] bg-stone-100 shadow-md">
                <img
                  src={room.coverImage}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {room.gallery.slice(0, 2).map((img, idx) => (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-xl h-24 sm:h-32 bg-stone-100 border border-stone-200"
                  >
                    <img
                      src={img}
                      alt={`${room.name} góc ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                <div className="overflow-hidden rounded-xl h-24 sm:h-32 bg-stone-100 border border-stone-200">
                  <img
                    src="/assets/menu/menu-03.jpg"
                    alt="Thực đơn tiệc Lưu Gia Palace"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Thông số & tiện ích */}
            <div className="rounded-2xl bg-editorial-cream p-6 sm:p-7 border border-stone-200/80 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-stone-900">
                Thông số không gian &amp; Tiện ích tiêu chuẩn
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-stone-700">
                <div className="flex items-center gap-2.5">
                  <FiLayers className="w-4 h-4 text-palace-emerald shrink-0" />
                  <span>
                    Vị trí: <strong>Tầng {room.floor}</strong> — 35 Nguyễn Đức Cảnh, Hải Phòng
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <FiUsers className="w-4 h-4 text-palace-emerald shrink-0" />
                  <span>
                    Sức chứa tiêu chuẩn: <strong>{room.capacityLabel}</strong>
                  </span>
                </div>
                {room.amenities.map((amen) => (
                  <div key={amen} className="flex items-center gap-2.5">
                    <FiCheckCircle className="w-4 h-4 text-palace-emerald shrink-0" />
                    <span>{amen}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-900">
                <FiGift className="w-4 h-4 text-palace-gold shrink-0" />
                <span>{room.highlightPerk}</span>
              </div>
            </div>

            {/* Mẫu Decor gợi ý lắp tại không gian này */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
                Mẫu Decor thực tế lắp đẹp tại {room.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {REAL_DECOR_GALLERY.slice(0, 2).map((dc) => (
                  <div
                    key={dc.id}
                    className="rounded-xl overflow-hidden border border-stone-200 bg-white shadow-xs"
                  >
                    <img src={dc.image} alt={dc.title} className="w-full h-48 object-cover" />
                    <div className="p-4">
                      <span className="text-[11px] font-semibold uppercase text-palace-emerald">
                        {dc.categoryLabel}
                      </span>
                      <h3 className="mt-1 font-semibold text-sm text-stone-900">{dc.title}</h3>
                      <p className="mt-1 text-xs text-stone-500">{dc.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cột phải: Sticky Quick Inquiry Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-2xl bg-white p-6 sm:p-7 border-2 border-palace-gold/60 shadow-xl space-y-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-palace-emerald">
                GIỮ LỊCH &amp; BÁO GIÁ NHANH
              </span>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-stone-900">
                Đặt tư vấn {room.name}
              </h2>
              <p className="mt-1 text-xs font-medium text-amber-800">
                Đang chọn: Tầng {room.floor} — Mã phòng {room.code} ({room.capacityLabel})
              </p>
            </div>

            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Họ và tên của bạn *"
                className="w-full h-11 px-3.5 rounded-[6px] border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
              <input
                type="tel"
                placeholder="Số điện thoại nhận báo giá Zalo *"
                className="w-full h-11 px-3.5 rounded-[6px] border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
              <input
                type="text"
                placeholder="Số khách / Số bàn dự kiến *"
                className="w-full h-11 px-3.5 rounded-[6px] border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
              <input
                type="date"
                className="w-full h-11 px-3.5 rounded-[6px] border border-stone-200 text-sm text-stone-700 focus:outline-none focus:border-palace-emerald"
              />
              <div className="p-3 rounded-lg bg-editorial-cream text-xs text-stone-700 flex items-start gap-2">
                <FiGift className="w-4 h-4 text-palace-emerald shrink-0 mt-0.5" />
                <span>
                  <strong>Ưu đãi:</strong> Free Decor từ bill 6tr · Tặng Chú hề từ ≥ 6 bàn.
                </span>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-[6px] bg-palace-coral hover:bg-[#d65342] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Gửi thông tin cho Sale tư vấn
              </button>
            </form>
          </aside>
        </div>
      </div>
    </div>
  )
}
