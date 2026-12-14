import { useState } from 'react'
import { FiArrowRight, FiLayers, FiUsers } from 'react-icons/fi'
import { LuCircleDot } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { useAppStore } from '../../context/useAppStore'
import { FLOOR_DIRECTORY, type RoomFloor } from '../../data/mockData'

type FilterMode = 'all' | 'vip' | 'hall' | RoomFloor

const FLOOR_NUMBERS: RoomFloor[] = [1, 5, 6, 7]

export default function HallSystemSection() {
  const { rooms } = useAppStore()
  const [filterMode, setFilterMode] = useState<FilterMode>('all')

  const filteredRooms = rooms.filter((room) => {
    if (filterMode === 'all') return true
    if (filterMode === 'vip' || filterMode === 'hall') return room.category === filterMode
    return room.floor === filterMode
  })

  const vipCount = rooms.filter((r) => r.category === 'vip').length
  const hallCount = rooms.filter((r) => r.category === 'hall').length

  const filterTabs: { id: FilterMode; label: string }[] = [
    { id: 'all', label: `Tất cả ${rooms.length} không gian` },
    { id: 'vip', label: `Tầng 1 & 6: ${vipCount} Phòng VIP (6–20 ng)` },
    { id: 'hall', label: `Tầng 5 & 7: ${hallCount} Hội trường (≤50 & >50 khách)` },
  ]

  return (
    <section id="he-thong-phong" className="py-18 lg:py-22 bg-editorial-gray">
      {/* 1. Header 2 cột & Bộ lọc nhanh */}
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
            {rooms.length} không gian riêng tư sang trọng từ phòng VIP 1 bàn gia đình tại Tầng 1
            đến đại sảnh thôi nôi, sinh nhật 300 khách trên Tầng 5 &amp; Tầng 7. Chọn phòng bên
            dưới để xem đầy đủ ảnh thực tế &amp; gợi ý decor.
          </p>

          {/* Bộ nút lọc nhanh */}
          <div className="pt-1 flex flex-wrap items-center gap-2.5">
            {filterTabs.map((tab) => {
              const isActive = filterMode === tab.id
              return (
                <button
                  key={String(tab.id)}
                  type="button"
                  onClick={() => setFilterMode(tab.id)}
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

      {/* 2. Danh bạ 4 Tầng (click để lọc nhanh theo tầng) */}
      <div className="mt-10 max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FLOOR_DIRECTORY.map((floor, idx) => {
            const floorNum = FLOOR_NUMBERS[idx]
            const isSelectedFloor = filterMode === floorNum
            const floorRoomCount = rooms.filter((r) => r.floor === floorNum).length
            return (
              <button
                key={floor.floorLabel}
                type="button"
                onClick={() => setFilterMode(isSelectedFloor ? 'all' : floorNum)}
                className={`text-left rounded-xl p-5 border transition-all cursor-pointer ${
                  isSelectedFloor
                    ? 'bg-palace-dark text-white border-palace-gold shadow-lg'
                    : 'bg-white border-stone-200/80 shadow-xs hover:border-palace-emerald/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={`text-xs font-semibold tracking-wider uppercase ${
                      isSelectedFloor ? 'text-palace-gold' : 'text-palace-emerald'
                    }`}
                  >
                    {floor.floorLabel}
                  </p>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                      isSelectedFloor
                        ? 'bg-palace-gold/20 text-palace-gold'
                        : 'bg-editorial-cream text-stone-600'
                    }`}
                  >
                    {floorRoomCount} phòng
                  </span>
                </div>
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

        {/* 3. Danh sách nút chọn nhanh 10 phòng — bấm vào trang chi tiết mới xem ảnh thực tế */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <p className="text-xs sm:text-[13px] font-medium text-stone-600">
              Chọn phòng để xem ảnh thực tế &amp; chi tiết ({filteredRooms.length}/{rooms.length}{' '}
              không gian):
            </p>
            {filterMode !== 'all' && (
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className="text-xs font-semibold text-palace-emerald hover:underline cursor-pointer"
              >
                Hiển thị tất cả {rooms.length} phòng
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {filteredRooms.map((room) => (
              <Link
                key={room.id}
                to={`/rooms/${room.slug}`}
                className="group rounded-xl bg-white border border-stone-200/90 hover:border-palace-emerald hover:shadow-md p-4 transition-all flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-palace-dark text-palace-gold text-xs font-bold tracking-wide">
                      {room.code}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-stone-500">
                      <FiLayers className="w-3 h-3 text-palace-emerald" />
                      Tầng {room.floor}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-lg font-semibold text-stone-900 group-hover:text-palace-emerald transition-colors">
                    {room.name}
                  </h3>

                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-stone-600">
                    <FiUsers className="w-3.5 h-3.5 text-palace-emerald shrink-0" />
                    <span>{room.capacityLabel}</span>
                  </p>
                </div>

                <div className="pt-2.5 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-palace-emerald">
                  <span>Xem ảnh &amp; chi tiết</span>
                  <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
