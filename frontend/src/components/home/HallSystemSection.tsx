import { FiGift, FiLayers, FiUsers } from 'react-icons/fi'
import { LuCircleDot } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { FLOOR_DIRECTORY, MOCK_ROOMS } from '../../data/mockData'

export default function HallSystemSection() {
  // TODO [LOGIC - FEN]:
  // 1. Dùng useState quản lý tab lọc hạng phòng ('all' | 'vip' | 'hall') hoặc lọc theo tầng (1 | 5 | 6 | 7)
  // 2. Dùng useState quản lý chỉ số activeIndex của Carousel 3 phòng (bấm vào thẻ 2 bên hoặc mũi tên để đổi phòng trung tâm)
  const leftRoom = MOCK_ROOMS[2] // Phòng VIP Lớn V3 - Tầng 1
  const centerRoom = MOCK_ROOMS[3] // Hội Trường Lớn HTL - Tầng 5
  const rightRoom = MOCK_ROOMS[4] // Hội Trường Nhỏ HTN - Tầng 5

  const filterTabs = [
    { id: 'all', label: 'Tất cả 10 không gian', active: true },
    { id: 'vip', label: 'Tầng 1 & 6: 6 Phòng VIP (6–20 ng)', active: false },
    { id: 'hall', label: 'Tầng 5 & 7: 4 Hội trường (≤50 & >50 khách)', active: false },
  ]

  return (
    <section id="he-thong-phong" className="py-20 lg:py-24 bg-editorial-gray overflow-hidden">
      {/* 1. Header 2 cột đặc trưng Lạc Hồng Palace: • CENTRAL SYSTEM gạch chân bên trái | Serif H2 bên phải */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4">
          <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] uppercase text-palace-emerald">
            <LuCircleDot className="w-3.5 h-3.5 shrink-0" />
            <span>CENTRAL SYSTEM</span>
          </p>
          <div className="mt-3 w-full h-[1.5px] bg-palace-emerald/80" />
        </div>

        <div className="lg:col-span-8 space-y-4">
          <h2 className="font-serif text-3xl sm:text-[40px] leading-tight font-medium text-stone-900">
            Hệ thống phòng tiệc &amp; Phòng VIP (Tầng 1 &amp; Tầng 5 – 7)
          </h2>
          <p className="text-sm sm:text-[15px] text-stone-600 max-w-2xl">
            10 không gian tiêu chuẩn sang trọng đáp ứng trọn vẹn từ bữa cơm tiếp khách VIP 6 người
            tại Tầng 1 đến đại tiệc thôi nôi, hội nghị 300 khách trên Tầng 5 &amp; Tầng 7.
          </p>

          {/* Bộ nút lọc nhanh */}
          <div className="pt-1 flex flex-wrap items-center gap-2.5">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`px-4 py-2 rounded-full text-xs sm:text-[13px] transition-colors cursor-pointer ${
                  tab.active
                    ? 'bg-palace-emerald text-white font-medium shadow-sm'
                    : 'bg-white text-stone-600 border border-stone-200 hover:border-palace-emerald'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Carousel 3-Up Spotlight (2 thẻ hai bên làm mờ tôn sảnh chính giữa + Thẻ thông tin trắng nổi) */}
      <div className="mt-12 max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Thẻ phụ bên trái */}
        <Link
          to={`/rooms/${leftRoom.slug}`}
          className="hidden lg:flex lg:col-span-3 relative h-[390px] rounded-xl overflow-hidden opacity-60 hover:opacity-85 transition-opacity group"
        >
          <img
            src={leftRoom.coverImage}
            alt={leftRoom.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <p className="text-xs uppercase tracking-wider text-palace-gold">
              Tầng {leftRoom.floor} · {leftRoom.capacityLabel}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium">{leftRoom.name}</h3>
          </div>
        </Link>

        {/* Thẻ Spotlight trung tâm + Floating White Spec Card */}
        <div className="lg:col-span-6 relative h-[420px] sm:h-[470px] rounded-2xl overflow-hidden shadow-xl group">
          <img
            src={centerRoom.coverImage}
            alt={centerRoom.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />

          {/* Thẻ trắng nổi ở đáy giữa ảnh (Chuẩn phong cách Lạc Hồng Palace) */}
          <div className="absolute bottom-5 inset-x-4 sm:inset-x-10 bg-white/97 backdrop-blur-sm rounded-xl shadow-2xl p-5 sm:p-6 border border-stone-100">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-palace-emerald">
                  ĐẠI SẢNH SỰ KIỆN CHỦ LỰC
                </span>
                <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-stone-900">
                  {centerRoom.name} (Tầng {centerRoom.floor})
                </h3>
              </div>
              <Link
                to={`/rooms/${centerRoom.slug}`}
                className="px-5 py-2.5 rounded-[6px] bg-palace-emerald text-white text-xs sm:text-sm font-medium hover:bg-palace-green transition-colors"
              >
                Xem ngay
              </Link>
            </div>

            <div className="mt-3.5 pt-3.5 border-t border-stone-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-[13px] text-stone-600">
              <span className="inline-flex items-center gap-1.5">
                <FiLayers className="w-4 h-4 text-palace-emerald" />
                Tầng 5 (cùng cỡ HTL 2 Tầng 7)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FiUsers className="w-4 h-4 text-palace-emerald" />
                {centerRoom.capacityLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-palace-emerald">
                <FiGift className="w-4 h-4" />
                Tặng Chú hề (≥ 6 bàn)
              </span>
            </div>
          </div>
        </div>

        {/* Thẻ phụ bên phải */}
        <Link
          to={`/rooms/${rightRoom.slug}`}
          className="hidden lg:flex lg:col-span-3 relative h-[390px] rounded-xl overflow-hidden opacity-60 hover:opacity-85 transition-opacity group"
        >
          <img
            src={rightRoom.coverImage}
            alt={rightRoom.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <p className="text-xs uppercase tracking-wider text-palace-gold">
              Tầng {rightRoom.floor} · {rightRoom.capacityLabel}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium">{rightRoom.name}</h3>
          </div>
        </Link>
      </div>

      {/* 3. Bảng danh bạ nhanh toàn bộ 10 Phòng theo 4 Tầng (Tầng 1, Tầng 5, Tầng 6, Tầng 7) */}
      <div className="mt-10 max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FLOOR_DIRECTORY.map((floor) => (
            <div
              key={floor.floorLabel}
              className="bg-white rounded-xl p-5 border border-stone-200/80 shadow-xs hover:border-palace-emerald/50 transition-colors"
            >
              <p className="text-xs font-semibold tracking-wider uppercase text-palace-emerald">
                {floor.floorLabel}
              </p>
              <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-stone-700 font-medium">
                {floor.roomsSummary}
              </p>
            </div>
          ))}
        </div>

        {/* Lưới danh sách 10 thẻ chip chuyển nhanh tới trang chi tiết từng phòng */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-stone-500 mr-1">Xem chi tiết từng phòng:</span>
          {MOCK_ROOMS.map((room) => (
            <Link
              key={room.id}
              to={`/rooms/${room.slug}`}
              className="px-3 py-1.5 rounded-md bg-white border border-stone-200 text-xs font-medium text-stone-700 hover:border-palace-emerald hover:text-palace-emerald transition-colors"
            >
              {room.code} (T{room.floor} · {room.capacityLabel})
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
