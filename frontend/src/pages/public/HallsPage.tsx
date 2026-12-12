import { useState } from 'react'
import { FiCheckCircle, FiGift, FiLayers, FiUsers } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import HallSystemSection from '../../components/home/HallSystemSection'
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

  const handleBookRoom = (code: string, category: 'vip' | 'hall') => {
    prefillBooking({
      roomCode: code,
      eventType: category === 'vip' ? 'vip' : 'thoi-noi',
    })
    navigate('/lien-he')
  }

  return (
    <div>
      <PageHeroBanner
        eyebrow="SỰ KIỆN · HỆ THỐNG 10 KHÔNG GIAN"
        title="Hệ thống 10 Phòng VIP & Hội trường (Tầng 1 & Tầng 5 – 7)"
        subtitle="Từ không gian VIP 6 – 20 khách kín đáo tại Tầng 1 & Tầng 6 đến các đại sảnh sự kiện 30 – 300 khách tầm nhìn thành phố trên Tầng 5 & Tầng 7."
        backgroundImage="/assets/decor/decor-07.jpg"
        breadcrumbs={[{ label: 'Sự kiện' }, { label: 'Hệ thống 10 phòng' }]}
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRooms.map((room) => (
              <article
                key={room.id}
                className="rounded-2xl overflow-hidden border border-stone-200/80 bg-white shadow-xs hover:shadow-lg transition-all flex flex-col"
              >
                <div className="relative h-56 overflow-hidden bg-stone-100">
                  <img
                    src={room.coverImage}
                    alt={room.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-palace-dark/85 text-palace-gold text-xs font-semibold border border-palace-gold/40">
                    Tầng {room.floor} · {room.code}
                  </span>
                  <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-white/92 text-palace-green text-[11px] font-semibold">
                    {room.category === 'vip' ? 'Phòng VIP' : 'Hội trường'}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <h3 className="font-serif text-2xl font-semibold text-stone-900">{room.name}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-stone-600">
                      <span className="inline-flex items-center gap-1">
                        <FiLayers className="w-3.5 h-3.5 text-palace-emerald" />
                        Tầng {room.floor}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FiUsers className="w-3.5 h-3.5 text-palace-emerald" />
                        {room.capacityLabel}
                      </span>
                    </div>
                    <p className="text-xs text-stone-500 leading-relaxed line-clamp-2">
                      {room.tagline}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {room.amenities.slice(0, 3).map((a) => (
                        <span
                          key={a}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-editorial-cream text-[11px] text-stone-700"
                        >
                          <FiCheckCircle className="w-3 h-3 text-palace-emerald shrink-0" />
                          {a}
                        </span>
                      ))}
                    </div>
                    <p className="text-[11.5px] font-medium text-amber-800 flex items-start gap-1.5 pt-1">
                      <FiGift className="w-3.5 h-3.5 text-palace-gold shrink-0 mt-0.5" />
                      <span>{room.highlightPerk}</span>
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-stone-100 flex items-center justify-between gap-2">
                    <Link
                      to={`/rooms/${room.slug}`}
                      className="text-xs sm:text-sm font-semibold text-palace-emerald hover:underline"
                    >
                      Xem chi tiết →
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleBookRoom(room.code, room.category)}
                      className="px-3.5 py-2 rounded-lg bg-palace-emerald hover:bg-palace-green text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Giữ phòng này
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
