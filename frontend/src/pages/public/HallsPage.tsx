import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import HallSystemSection from '../../components/home/HallSystemSection'
import RoomSpecCard from '../../components/rooms/RoomSpecCard'
import { useAppStore } from '../../context/useAppStore'
import type { RoomFloor } from '../../data/mockData'

type DirectoryFilter = 'all' | 'vip' | 'hall' | RoomFloor

export default function HallsPage() {
  const { rooms, prefillBooking } = useAppStore()
  const navigate = useNavigate()
  const [directoryFilter, setDirectoryFilter] = useState<DirectoryFilter>('all')

  const filteredRooms = rooms.filter((r) => {
    if (directoryFilter === 'all') return true
    if (directoryFilter === 'vip' || directoryFilter === 'hall') return r.category === directoryFilter
    return r.floor === directoryFilter
  })

  const handleBookRoom = (room: (typeof rooms)[number]) => {
    prefillBooking({
      roomCode: room.code,
      eventType: room.category === 'vip' ? 'vip' : 'thoi-noi',
      note: `Quan tâm kiểm tra lịch trống & giữ phòng ${room.name} (Tầng ${room.floor} · ${room.capacityLabel}).`,
    })
    navigate('/lien-he')
  }

  return (
    <div>
      <PageHeroBanner
        eyebrow="SỰ KIỆN · 6 PHÒNG VIP & 4 HỘI TRƯỜNG"
        title="Hệ thống 6 Phòng VIP & 4 Hội trường (Tầng 1 & Tầng 5 – 7)"
        subtitle="Từ không gian VIP 6 – 20 khách kín đáo tại Tầng 1 & Tầng 6 đến Hội trường nhỏ (dưới 50 khách) và Hội trường lớn (trên 50 khách) trên Tầng 5 & Tầng 7."
        backgroundImage="/photos/spaces/vip-room-2.webp"
        breadcrumbs={[{ label: 'Sự kiện' }, { label: '6 Phòng VIP & 4 Hội trường' }]}
      />

      {/* Carousel Spotlight tương tác */}
      <HallSystemSection />

      {/* Danh sách chi tiết dạng Grid toàn bộ 10 phòng */}
      <section className="py-18 lg:py-22 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
                [ DANH SÁCH ĐẦY ĐỦ ]
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
                So sánh nhanh toàn bộ {rooms.length} không gian
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: `Tất cả (${rooms.length})` },
                  { id: 1, label: 'Tầng 1' },
                  { id: 5, label: 'Tầng 5' },
                  { id: 6, label: 'Tầng 6' },
                  { id: 7, label: 'Tầng 7' },
                ] as { id: DirectoryFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={String(tab.id)}
                  type="button"
                  onClick={() => setDirectoryFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    directoryFilter === tab.id
                      ? 'bg-palace-emerald text-white shadow-xs'
                      : 'bg-editorial-gray text-stone-600 border border-stone-200 hover:border-palace-emerald'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredRooms.map((room) => (
              <div key={room.id} className="space-y-2.5">
                <RoomSpecCard room={room} variant="compact" showPhoto={false} linkToDetail />
                <div className="flex items-center justify-between px-1">
                  <Link
                    to={`/rooms/${room.slug}`}
                    className="text-xs sm:text-sm font-semibold text-palace-emerald hover:underline"
                  >
                    Xem ảnh &amp; chi tiết {room.name} →
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleBookRoom(room)}
                    className="px-4 py-2 rounded-lg bg-palace-emerald hover:bg-palace-green text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Giữ phòng này
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
