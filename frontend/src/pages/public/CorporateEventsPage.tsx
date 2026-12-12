import {
  FiArrowRight,
  FiCheckCircle,
  FiFileText,
  FiMonitor,
  FiMusic,
  FiUsers,
} from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import { useAppStore } from '../../context/useAppStore'

const CORPORATE_SPECS = [
  {
    icon: FiMonitor,
    title: 'Màn hình LED & Sân khấu lớn',
    desc: 'Hiển thị sắc nét slide tổng kết, video thương hiệu và backdrop sự kiện quy mô đến 300 khách.',
  },
  {
    icon: FiMusic,
    title: 'Âm thanh & Ánh sáng chuyên nghiệp',
    desc: 'Hệ thống loa hội trường, micro không dây chuẩn sự kiện cho phát biểu, văn nghệ và Gala Dinner.',
  },
  {
    icon: FiFileText,
    title: 'Hỗ trợ xuất hóa đơn VAT & Hợp đồng',
    desc: 'Thủ tục nhanh gọn cho doanh nghiệp, cơ quan, đối tác; hỗ trợ chạy thử kịch bản trước giờ G.',
  },
]

export default function CorporateEventsPage() {
  const { rooms, prefillBooking } = useAppStore()
  const navigate = useNavigate()

  const hallRooms = rooms.filter((r) => r.category === 'hall')

  const handleRequestCorporateQuote = (roomCode?: string) => {
    prefillBooking({
      roomCode: roomCode ?? 'HTL',
      eventType: 'hoi-nghi',
      note: 'Cần báo giá tổ chức Hội nghị / Gala Dinner doanh nghiệp kèm màn hình LED và xuất hóa đơn VAT.',
    })
    navigate('/lien-he')
  }

  return (
    <div>
      <PageHeroBanner
        eyebrow="SỰ KIỆN · HỘI NGHỊ & GALA DINNER"
        title="Tổ chức Hội nghị, Gala Dinner & Tất niên doanh nghiệp"
        subtitle="Hệ thống 4 Hội trường chuyên biệt trên Tầng 5 và Tầng 7 với tầm nhìn thành phố Hải Phòng, màn hình LED lớn, sân khấu sự kiện và sức chứa linh hoạt từ 30 đến 300 khách."
        backgroundImage="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=85"
        breadcrumbs={[
          { label: 'Sự kiện', to: '/he-thong-phong' },
          { label: 'Tổ chức sự kiện & Hội nghị' },
        ]}
      />

      {/* Trang thiết bị tiêu chuẩn doanh nghiệp */}
      <section className="py-18 lg:py-22 bg-editorial-cream border-b border-stone-200/70">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
                [ CORPORATE STANDARD ]
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
                Hạ tầng sự kiện đồng bộ tại Tầng 5 &amp; Tầng 7
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleRequestCorporateQuote()}
              className="px-6 py-3 rounded-lg bg-palace-emerald hover:bg-palace-green text-white text-sm font-semibold cursor-pointer transition-colors self-start md:self-auto"
            >
              Nhận báo giá đoàn doanh nghiệp
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORPORATE_SPECS.map((spec) => {
              const Icon = spec.icon
              return (
                <div
                  key={spec.title}
                  className="rounded-2xl bg-white p-6 sm:p-7 border border-stone-200/80 shadow-xs space-y-3.5"
                >
                  <span className="w-11 h-11 rounded-xl bg-palace-dark text-palace-gold flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-stone-900">{spec.title}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{spec.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Danh sách 4 Hội trường sự kiện */}
      <section className="py-18 lg:py-22 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
                [ 4 HỘI TRƯỜNG CHUYÊN BIỆT ]
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
                Lựa chọn đại sảnh theo quy mô sự kiện
              </h2>
            </div>
            <Link
              to="/he-thong-phong"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-palace-emerald hover:underline"
            >
              <span>Xem cả 6 Phòng VIP tiếp khách</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {hallRooms.map((room) => (
              <div
                key={room.id}
                className="rounded-2xl overflow-hidden border border-stone-200/80 bg-white shadow-sm hover:shadow-lg transition-all flex flex-col"
              >
                <div className="relative h-64 overflow-hidden bg-stone-100">
                  <img
                    src={room.coverImage}
                    alt={room.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-palace-dark/85 text-palace-gold text-xs font-semibold border border-palace-gold/40">
                    Tầng {room.floor} · Mã {room.code}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-2xl font-semibold text-stone-900">
                        {room.name}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-palace-emerald text-xs font-semibold">
                        <FiUsers className="w-3.5 h-3.5" />
                        {room.capacityLabel}
                      </span>
                    </div>
                    <p className="text-sm text-stone-600 leading-relaxed">{room.description}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {room.amenities.map((amen) => (
                        <span
                          key={amen}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-editorial-cream text-xs text-stone-700"
                        >
                          <FiCheckCircle className="w-3 h-3 text-palace-emerald" />
                          {amen}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={`/rooms/${room.slug}`}
                      className="text-sm font-semibold text-palace-emerald hover:underline"
                    >
                      Xem ảnh &amp; thông số chi tiết →
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleRequestCorporateQuote(room.code)}
                      className="px-4 py-2 rounded-lg bg-palace-dark hover:bg-palace-green text-palace-gold text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
                    >
                      Đặt khảo sát sảnh {room.code}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
