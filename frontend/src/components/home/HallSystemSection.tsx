import { useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiGift, FiLayers, FiUsers } from 'react-icons/fi'
import { LuCircleDot } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useAppStore } from '../../context/useAppStore'
import { FLOOR_DIRECTORY, type RoomFloor } from '../../data/mockData'

type FilterMode = 'all' | 'vip' | 'hall' | RoomFloor

const FLOOR_NUMBERS: RoomFloor[] = [1, 5, 6, 7]

export default function HallSystemSection() {
  const { rooms } = useAppStore()
  const [filterMode, setFilterMode] = useState<FilterMode>('all')
  const [activeIndex, setActiveIndex] = useState(3) // Mặc định Spotlight: Hội Trường Lớn HTL

  const filteredRooms = rooms.filter((room) => {
    if (filterMode === 'all') return true
    if (filterMode === 'vip' || filterMode === 'hall') return room.category === filterMode
    return room.floor === filterMode
  })

  const safeList = filteredRooms.length > 0 ? filteredRooms : rooms
  const safeIndex = activeIndex % safeList.length
  const centerRoom = safeList[safeIndex]
  const leftIndex = (safeIndex - 1 + safeList.length) % safeList.length
  const rightIndex = (safeIndex + 1) % safeList.length
  const leftRoom = safeList[leftIndex]
  const rightRoom = safeList[rightIndex]

  const handleSelectFilter = (mode: FilterMode) => {
    setFilterMode(mode)
    setActiveIndex(0)
  }

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + safeList.length) % safeList.length)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % safeList.length)
  }

  const vipCount = rooms.filter((r) => r.category === 'vip').length
  const hallCount = rooms.filter((r) => r.category === 'hall').length

  const filterTabs: { id: FilterMode; label: string }[] = [
    { id: 'all', label: `Tất cả ${rooms.length} không gian` },
    { id: 'vip', label: `Tầng 1 & 6: ${vipCount} Phòng VIP (6–20 ng)` },
    { id: 'hall', label: `Tầng 5 & 7: ${hallCount} Hội trường (≤50 & >50 khách)` },
  ]

  return (
    <section id="he-thong-phong" className="py-20 lg:py-24 bg-editorial-gray overflow-hidden">
      {/* 1. Header 2 cột */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4">
          <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] uppercase text-palace-emerald">
            <LuCircleDot className="w-3.5 h-3.5 shrink-0" />
            <span>CENTRAL SYSTEM</span>
          </p>
          <div className="mt-3 w-full h-[1.5px] bg-palace-emerald/80" />
        </div>

        <div className="lg:col-span-8 space-y-4">
          <h2 className="font-serif text-3xl sm:text-[42px] leading-tight font-medium text-stone-900">
            Hệ thống phòng tiệc &amp; Phòng VIP (Tầng 1 &amp; Tầng 5 – 7)
          </h2>
          <p className="text-sm sm:text-[15px] text-stone-600 max-w-2xl">
            {rooms.length} không gian tiêu chuẩn sang trọng đáp ứng trọn vẹn từ bữa cơm tiếp khách
            VIP 6 người tại Tầng 1 đến đại tiệc thôi nôi, hội nghị 300 khách trên Tầng 5 &amp; Tầng
            7.
          </p>

          {/* Bộ nút lọc nhanh */}
          <div className="pt-1 flex flex-wrap items-center gap-2.5">
            {filterTabs.map((tab) => {
              const isActive = filterMode === tab.id
              return (
                <button
                  key={String(tab.id)}
                  type="button"
                  onClick={() => handleSelectFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-[13px] transition-all cursor-pointer ${
                    isActive
                      ? 'bg-palace-emerald text-white font-semibold shadow-sm'
                      : 'bg-white text-stone-600 border border-stone-200 hover:border-palace-emerald'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* 2. Carousel 3-Up Spotlight */}
      <div className="mt-12 max-w-[1440px] mx-auto px-4 sm:px-8 relative">
        {safeList.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Phòng trước đó"
              className="hidden sm:flex absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-palace-emerald hover:text-white text-stone-800 border border-stone-200 shadow-lg items-center justify-center transition-colors cursor-pointer"
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Phòng tiếp theo"
              className="hidden sm:flex absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-palace-emerald hover:text-white text-stone-800 border border-stone-200 shadow-lg items-center justify-center transition-colors cursor-pointer"
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Thẻ phụ bên trái (click để xoay vào trung tâm) */}
          <button
            type="button"
            onClick={() => setActiveIndex(leftIndex)}
            className="hidden lg:flex lg:col-span-3 relative h-[390px] rounded-2xl overflow-hidden opacity-65 hover:opacity-95 transition-all group cursor-pointer text-left"
          >
            <img
              src={leftRoom.coverImage}
              alt={leftRoom.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="text-xs uppercase tracking-wider text-palace-gold">
                Tầng {leftRoom.floor} · {leftRoom.capacityLabel}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium">{leftRoom.name}</h3>
            </div>
          </button>

          {/* Thẻ Spotlight trung tâm */}
          <div className="lg:col-span-6 relative h-[430px] sm:h-[480px] rounded-2xl overflow-hidden shadow-2xl group border border-palace-gold/25">
            <img
              src={centerRoom.coverImage}
              alt={centerRoom.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-palace-dark/80 backdrop-blur-xs text-palace-gold text-xs font-semibold border border-palace-gold/40">
              {safeIndex + 1} / {safeList.length} · Mã {centerRoom.code}
            </span>

            {/* Floating White Spec Card */}
            <div className="absolute bottom-4 sm:bottom-5 inset-x-3.5 sm:inset-x-8 bg-white/97 backdrop-blur-sm rounded-xl shadow-2xl p-4 sm:p-6 border border-stone-100">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-palace-emerald">
                    {centerRoom.category === 'hall'
                      ? 'ĐẠI SẢNH SỰ KIỆN & HỘI NGHỊ'
                      : 'PHÒNG VIP RIÊNG TƯ'}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-stone-900">
                    {centerRoom.name} (Tầng {centerRoom.floor})
                  </h3>
                </div>
                <Link
                  to={`/rooms/${centerRoom.slug}`}
                  className="px-5 py-2.5 rounded-lg bg-palace-emerald text-white text-xs sm:text-sm font-semibold hover:bg-palace-green transition-colors shadow-xs"
                >
                  Xem chi tiết
                </Link>
              </div>

              <div className="mt-3.5 pt-3.5 border-t border-stone-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-stone-600">
                <span className="inline-flex items-center gap-1.5">
                  <FiLayers className="w-4 h-4 text-palace-emerald shrink-0" />
                  Tầng {centerRoom.floor}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiUsers className="w-4 h-4 text-palace-emerald shrink-0" />
                  {centerRoom.capacityLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-palace-emerald">
                  <FiGift className="w-4 h-4 shrink-0" />
                  <span className="line-clamp-1">{centerRoom.highlightPerk}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Thẻ phụ bên phải (click để xoay vào trung tâm) */}
          <button
            type="button"
            onClick={() => setActiveIndex(rightIndex)}
            className="hidden lg:flex lg:col-span-3 relative h-[390px] rounded-2xl overflow-hidden opacity-65 hover:opacity-95 transition-all group cursor-pointer text-left"
          >
            <img
              src={rightRoom.coverImage}
              alt={rightRoom.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="text-xs uppercase tracking-wider text-palace-gold">
                Tầng {rightRoom.floor} · {rightRoom.capacityLabel}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium">{rightRoom.name}</h3>
            </div>
          </button>
        </div>

        {/* Điều hướng gọn trên Mobile (< sm) */}
        <div className="mt-4 flex sm:hidden items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Phòng trước đó"
            className="w-9 h-9 rounded-full bg-white border border-stone-200 text-stone-700 flex items-center justify-center shadow-xs cursor-pointer"
          >
            <FiChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-medium text-stone-600">
            {safeIndex + 1} / {safeList.length} không gian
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

      {/* 3. Danh bạ 4 Tầng (click để lọc nhanh theo tầng) */}
      <div className="mt-10 max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FLOOR_DIRECTORY.map((floor, idx) => {
            const floorNum = FLOOR_NUMBERS[idx]
            const isSelectedFloor = filterMode === floorNum
            return (
              <button
                key={floor.floorLabel}
                type="button"
                onClick={() => handleSelectFilter(isSelectedFloor ? 'all' : floorNum)}
                className={`text-left rounded-xl p-5 border transition-all cursor-pointer ${
                  isSelectedFloor
                    ? 'bg-palace-dark text-white border-palace-gold shadow-lg'
                    : 'bg-white border-stone-200/80 shadow-xs hover:border-palace-emerald/60'
                }`}
              >
                <p
                  className={`text-xs font-semibold tracking-wider uppercase ${
                    isSelectedFloor ? 'text-palace-gold' : 'text-palace-emerald'
                  }`}
                >
                  {floor.floorLabel}
                </p>
                <p
                  className={`mt-2 text-xs sm:text-[13px] leading-relaxed font-medium ${
                    isSelectedFloor ? 'text-stone-200' : 'text-stone-700'
                  }`}
                >
                  {floor.roomsSummary}
                </p>
              </button>
            )
          })}
        </div>

        {/* Lưới danh sách chip chuyển nhanh tới trang chi tiết từng phòng */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-stone-500 mr-1">Xem chi tiết từng phòng:</span>
          {rooms.map((room) => (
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
