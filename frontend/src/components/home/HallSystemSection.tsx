import { useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiUser } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '../../context/useAppStore'
import { getRoomSpecs } from '../../data/mockData'

export default function HallSystemSection() {
  const { rooms, prefillBooking } = useAppStore()
  const navigate = useNavigate()
  // Chỉ đưa các không gian có ảnh thực tế riêng biệt vào Carousel (không lặp lại cùng 1 ảnh cho nhiều phòng)
  const showcaseRooms = rooms.filter(
    (room, idx, arr) => arr.findIndex((other) => other.coverImage === room.coverImage) === idx,
  )
  const [activeIndex, setActiveIndex] = useState(3) // Mặc định chính giữa: Hội Trường Lớn

  if (showcaseRooms.length === 0) return null

  const safeIndex = activeIndex % showcaseRooms.length
  const centerRoom = showcaseRooms[safeIndex]
  const leftIndex = (safeIndex - 1 + showcaseRooms.length) % showcaseRooms.length
  const rightIndex = (safeIndex + 1) % showcaseRooms.length
  const leftRoom = showcaseRooms[leftIndex]
  const rightRoom = showcaseRooms[rightIndex]
  const centerSpecs = getRoomSpecs(centerRoom)

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + showcaseRooms.length) % showcaseRooms.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % showcaseRooms.length)
  }

  return (
    <section id="he-thong-phong" className="py-18 lg:py-28 bg-[#f3f4f4] overflow-hidden">
      {/* 1. Header 2 cột tinh giản chuẩn lachongpalace.vn */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 pb-10 lg:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        <div className="lg:col-span-3">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-stone-700">
            <span className="w-1.5 h-1.5 rounded-full bg-palace-emerald shrink-0" />
            <span>CENTRAL SYSTEM</span>
          </p>
          <div className="mt-2.5 w-full h-[1px] bg-palace-emerald" />
        </div>

        <div className="lg:col-span-9 lg:pl-6">
          <h2 className="font-serif text-3xl sm:text-[42px] leading-tight font-normal text-stone-900">
            Hệ thống phòng tiệc
          </h2>
          <p className="mt-3.5 text-sm sm:text-[15px] leading-7 text-stone-600 max-w-2xl">
            Hệ thống {rooms.length} phòng tiệc &amp; phòng VIP đa dạng sức chứa tại Lưu Gia Palace
            đáp ứng trọn vẹn từ tiệc sinh nhật gia đình ấm cúng đến đại tiệc thôi nôi quy mô lớn tại
            Hải Phòng.
          </p>
        </div>
      </div>

      {/* 2. Slider 3 ảnh ngang tràn viền chuẩn lachongpalace.vn */}
      <div className="relative w-full group/slider">
        {rooms.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Phòng trước đó"
              className="hidden lg:flex absolute left-4 top-[215px] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 hover:bg-palace-emerald hover:text-white text-stone-800 shadow-lg items-center justify-center opacity-0 group-hover/slider:opacity-100 transition-all cursor-pointer"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Phòng tiếp theo"
              className="hidden lg:flex absolute right-4 top-[215px] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/90 hover:bg-palace-emerald hover:text-white text-stone-800 shadow-lg items-center justify-center opacity-0 group-hover/slider:opacity-100 transition-all cursor-pointer"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5 items-start">
          {/* Ảnh phụ bên trái — ảnh sạch nguyên bản, click để xoay vào giữa */}
          <button
            type="button"
            onClick={() => setActiveIndex(leftIndex)}
            aria-label={`Xem ${leftRoom.name}`}
            className="hidden lg:block h-[430px] w-full overflow-hidden bg-stone-200 cursor-pointer group"
          >
            <img
              src={leftRoom.coverImage}
              alt={leftRoom.name}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          </button>

          {/* Ảnh trung tâm đang chọn + Hộp trắng nổi tràn xuống dưới đáy ảnh */}
          <div className="relative pb-2">
            <div className="h-[340px] sm:h-[430px] w-full overflow-hidden bg-stone-200">
              <img
                src={centerRoom.coverImage}
                alt={centerRoom.name}
                className="w-full h-full object-cover transition-transform duration-700"
              />
            </div>

            {/* White Floating Spec Box chuẩn Lạc Hồng Palace */}
            <div className="-mt-14 mx-4 sm:mx-6 relative z-10 bg-white rounded-md px-5 py-5 text-center shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-stone-900">
                  {centerRoom.name}
                </h3>
                <Link
                  to={`/rooms/${centerRoom.slug}`}
                  className="px-4 py-1.5 rounded bg-palace-emerald hover:bg-palace-green text-white text-sm font-medium transition-colors"
                >
                  Xem ngay
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    prefillBooking({
                      roomCode: centerRoom.code,
                      eventType: centerRoom.category === 'vip' ? 'vip' : 'thoi-noi',
                      note: `Quan tâm kiểm tra lịch trống & giữ phòng ${centerRoom.name} (Tầng ${centerRoom.floor} · ${centerRoom.capacityLabel}).`,
                    })
                    navigate('/lien-he')
                  }}
                  className="px-4 py-1.5 rounded border border-palace-emerald text-palace-emerald hover:bg-palace-emerald hover:text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Giữ phòng
                </button>
              </div>

              <div className="mt-3 flex items-center justify-center gap-7 text-sm sm:text-[15px] text-stone-700">
                <span className="inline-flex items-center gap-2">
                  <FiMaximize2 className="w-4 h-4 text-palace-emerald shrink-0" />
                  <span>{centerSpecs.area}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <FiUser className="w-4 h-4 text-palace-emerald shrink-0" />
                  <span>
                    {centerRoom.category === 'hall'
                      ? centerRoom.minCapacity > 50
                        ? 'Trên 50 khách'
                        : 'Dưới 50 khách'
                      : `${centerRoom.maxCapacity} khách`}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Ảnh phụ bên phải — ảnh sạch nguyên bản, click để xoay vào giữa */}
          <button
            type="button"
            onClick={() => setActiveIndex(rightIndex)}
            aria-label={`Xem ${rightRoom.name}`}
            className="hidden lg:block h-[430px] w-full overflow-hidden bg-stone-200 cursor-pointer group"
          >
            <img
              src={rightRoom.coverImage}
              alt={rightRoom.name}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          </button>
        </div>

        {/* Nút chuyển phòng gọn cho Mobile (< lg) */}
        <div className="mt-5 flex lg:hidden items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Phòng trước đó"
            className="w-9 h-9 rounded-full bg-white border border-stone-200 text-stone-700 flex items-center justify-center shadow-xs cursor-pointer"
          >
            <FiChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-medium text-stone-600">
            {safeIndex + 1} / {showcaseRooms.length} không gian tiêu biểu
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Phòng tiếp theo"
            className="w-9 h-9 rounded-full bg-palace-emerald text-white flex items-center justify-center shadow-xs cursor-pointer"
          >
            <FiChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
