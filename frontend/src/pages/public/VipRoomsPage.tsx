import { useState } from 'react'
import { FiCheckCircle, FiGift, FiLock, FiUsers } from 'react-icons/fi'
import { LuCrown } from 'react-icons/lu'
import { Link, useNavigate } from 'react-router-dom'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import { useAppStore } from '../../context/useAppStore'

export default function VipRoomsPage() {
  const { rooms, prefillBooking } = useAppStore()
  const navigate = useNavigate()
  const [floorFilter, setFloorFilter] = useState<'all' | 1 | 6>('all')

  const vipRooms = rooms.filter((r) => r.category === 'vip')
  const visibleVipRooms = vipRooms.filter((r) =>
    floorFilter === 'all' ? true : r.floor === floorFilter,
  )

  const handleBookVip = (code: string) => {
    prefillBooking({
      roomCode: code,
      eventType: 'vip',
      note: `Cần giữ Phòng VIP ${code} cho bữa tiệc tiếp khách / gia đình riêng tư.`,
    })
    navigate('/lien-he')
  }

  return (
    <div>
      <PageHeroBanner
        eyebrow="PRIVATE DINING · VIP ROOMS"
        title="Hệ thống 6 Phòng VIP riêng tư (Tầng 1 & Tầng 6)"
        subtitle="Không gian khép kín sang trọng, cách âm riêng tư, bàn tròn xoay VIP cùng dịch vụ phục vụ tận bàn cho bữa cơm gia đình 6 – 20 người và tiếp đón đối tác quan trọng."
        backgroundImage="/photos/spaces/vip-room-4.webp"
        breadcrumbs={[{ label: 'Phòng VIP' }]}
      />

      {/* Đặc quyền Phòng VIP */}
      <section className="py-10 bg-editorial-cream border-b border-palace-gold/30">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-white p-5 border border-stone-200/80 flex items-start gap-3">
            <FiLock className="w-5 h-5 text-palace-emerald shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-palace-green">Cách âm riêng tư tuyệt đối</p>
              <p className="mt-0.5 text-xs text-stone-600">
                Thuận tiện trao đổi công việc, tiếp đối tác hoặc quây quần đại gia đình 3 thế hệ.
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-white p-5 border border-stone-200/80 flex items-start gap-3">
            <LuCrown className="w-5 h-5 text-palace-gold shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-palace-green">Tầng 1 dễ di chuyển &amp; Tầng 6 view cao</p>
              <p className="mt-0.5 text-xs text-stone-600">
                Tầng 1 phù hợp gia đình có ông bà lớn tuổi; Tầng 6 yên tĩnh, cửa kính thoáng rộng.
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-white p-5 border border-stone-200/80 flex items-start gap-3">
            <FiGift className="w-5 h-5 text-palace-emerald shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-palace-green">Free Decor 0đ &amp; Miễn phí rượu quê</p>
              <p className="mt-0.5 text-xs text-stone-600">
                Phòng V3 &amp; V7 (2–3 bàn) dễ dàng đạt bill từ 6tr trở lên (chưa bao gồm thuế VAT)
                nhận ngay gói Decor tặng 0đ.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lọc & Lưới 6 Phòng VIP */}
      <section className="py-18 lg:py-22 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
                [ DANH SÁCH PHÒNG VIP ]
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
                Chọn Phòng VIP phù hợp số lượng khách
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: `Tất cả (${vipRooms.length} phòng VIP)` },
                  { id: 1, label: 'Tầng 1 (V1 · V2 · V3)' },
                  { id: 6, label: 'Tầng 6 (V5 · V6 · V7)' },
                ] as { id: 'all' | 1 | 6; label: string }[]
              ).map((tab) => (
                <button
                  key={String(tab.id)}
                  type="button"
                  onClick={() => setFloorFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    floorFilter === tab.id
                      ? 'bg-palace-emerald text-white shadow-xs'
                      : 'bg-editorial-gray text-stone-600 border border-stone-200 hover:border-palace-emerald'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4 ảnh không gian Phòng VIP thực tế không lặp lại */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              { src: '/photos/spaces/vip-room-1.webp', label: 'VIP bàn dài tường phào vàng' },
              { src: '/photos/spaces/vip-room-2.webp', label: 'VIP bàn tròn view kính phố' },
              { src: '/photos/spaces/vip-room-3.webp', label: 'VIP ốp gỗ ấm cúng riêng tư' },
              { src: '/photos/spaces/vip-room-4.webp', label: 'VIP lớn có góc setup Decor' },
            ].map((photo) => (
              <div
                key={photo.src}
                className="relative rounded-xl overflow-hidden aspect-[4/3] bg-stone-100 shadow-xs"
              >
                <img
                  src={photo.src}
                  alt={photo.label}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded-md bg-palace-dark/80 text-white text-[11px] font-medium truncate">
                  {photo.label}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleVipRooms.map((room) => (
              <article
                key={room.id}
                className="rounded-2xl overflow-hidden border border-stone-200/80 bg-white shadow-xs hover:shadow-lg transition-all flex flex-col"
              >
                <div className="px-5 pt-5 pb-3 border-b border-stone-100 flex items-center justify-between gap-2 bg-editorial-cream/50">
                  <span className="px-3 py-1 rounded-full bg-palace-dark text-palace-gold text-xs font-semibold">
                    Tầng {room.floor} · {room.code}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-900">
                    <FiUsers className="w-3.5 h-3.5 text-palace-emerald" />
                    {room.capacityLabel}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <h3 className="font-serif text-2xl font-semibold text-stone-900">
                      {room.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {room.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {room.amenities.map((amen) => (
                        <span
                          key={amen}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-editorial-cream text-[11px] text-stone-700"
                        >
                          <FiCheckCircle className="w-3 h-3 text-palace-emerald shrink-0" />
                          {amen}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                    <Link
                      to={`/rooms/${room.slug}`}
                      className="text-xs sm:text-sm font-semibold text-palace-emerald hover:underline"
                    >
                      Xem ảnh &amp; thông số →
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleBookVip(room.code)}
                      className="px-4 py-2 rounded-lg bg-palace-green hover:bg-palace-emerald text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Đặt {room.code}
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
