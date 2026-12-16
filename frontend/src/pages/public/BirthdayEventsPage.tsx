import { FiArrowRight, FiCheckCircle, FiGift, FiUsers } from 'react-icons/fi'
import { LuPartyPopper } from 'react-icons/lu'
import { Link, useNavigate } from 'react-router-dom'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import { useAppStore } from '../../context/useAppStore'
import { BRAND_INFO } from '../../data/mockData'

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Chọn phòng phù hợp quy mô',
    desc: 'Từ Phòng VIP V1–V7 (1–3 bàn) ấm cúng đến Hội trường nhỏ (dưới 50 khách) & Hội trường lớn (trên 50 khách) có sân khấu riêng.',
  },
  {
    step: '02',
    title: 'Chọn concept Decor 0 Đồng',
    desc: 'Lựa chọn mẫu phông bóng cho bé gái / bé trai / sinh nhật người lớn, in tên & chibi theo yêu cầu.',
  },
  {
    step: '03',
    title: 'Chốt thực đơn hải sản tươi',
    desc: 'Hơn 27 trang thực đơn hải sản & đặc sản Hải Phòng, tối ưu ngân sách từ 2.5tr – 3.8tr/bàn.',
  },
  {
    step: '04',
    title: 'Tận hưởng trọn vẹn ngày vui',
    desc: 'Đội ngũ Lưu Gia setup sẵn phông, âm thanh & tặng Chú hề vặn bóng hoạt náo cho tiệc từ ≥ 6 bàn.',
  },
]

export default function BirthdayEventsPage() {
  const { rooms, decorGallery, selectDecorForBooking, prefillBooking } = useAppStore()
  const navigate = useNavigate()

  const recommendedRooms = rooms.filter((r) => ['V3', 'V7', 'HTN', 'HTL'].includes(r.code))
  const featuredDecors = decorGallery.slice(0, 4)

  const handleBookBirthday = (roomCode?: string) => {
    prefillBooking({
      roomCode: roomCode ?? 'HTN',
      eventType: 'thoi-noi',
      note: 'Cần tư vấn trọn gói tiệc Thôi nôi / Sinh nhật kèm ưu đãi Decor 0 Đồng.',
    })
    navigate('/lien-he')
  }

  return (
    <div>
      <PageHeroBanner
        eyebrow="SỰ KIỆN · THÔI NÔI & SINH NHẬT"
        title="Tổ chức tiệc Thôi nôi & Sinh nhật trọn gói 0 lo âu"
        subtitle="Không gian sang trọng, ấm cúng cùng ưu đãi Decor tặng từ bill 6 triệu trở lên (chưa bao gồm thuế VAT) và Chú hề hoạt náo vui nhộn cho tiệc từ 6 bàn trở lên."
        backgroundImage="/assets/decor/decor-01.webp"
        breadcrumbs={[{ label: 'Sự kiện', to: '/he-thong-phong' }, { label: 'Thôi nôi & Sinh nhật' }]}
      />

      {/* Thanh đặc quyền nổi bật */}
      <section className="py-10 bg-editorial-cream border-b border-palace-gold/30">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-white p-5 border border-palace-gold/40 flex items-start gap-3 shadow-xs">
            <FiGift className="w-5 h-5 text-palace-emerald shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-palace-green">Gói Decor 0 Đồng</p>
              <p className="mt-0.5 text-xs text-stone-600">{BRAND_INFO.promos.freeDecorRule}</p>
            </div>
          </div>
          <div className="rounded-xl bg-white p-5 border border-palace-gold/40 flex items-start gap-3 shadow-xs">
            <LuPartyPopper className="w-5 h-5 text-palace-gold shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-palace-green">Tặng Chú hề hoạt náo</p>
              <p className="mt-0.5 text-xs text-stone-600">{BRAND_INFO.promos.clownRule}</p>
            </div>
          </div>
          <div className="rounded-xl bg-white p-5 border border-palace-gold/40 flex items-start gap-3 shadow-xs">
            <FiCheckCircle className="w-5 h-5 text-palace-emerald shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-palace-green">Miễn phí mang rượu quê</p>
              <p className="mt-0.5 text-xs text-stone-600">{BRAND_INFO.promos.corkageRule}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quy trình 4 bước đặt tiệc */}
      <section className="py-18 lg:py-22 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
                [ 4 BƯỚC TRỌN GÓI ]
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
                Quy trình chuẩn bị tiệc thôi nôi &amp; sinh nhật
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleBookBirthday()}
              className="px-6 py-3 rounded-lg bg-palace-coral hover:bg-[#d65342] text-white text-sm font-semibold cursor-pointer transition-colors self-start md:self-auto"
            >
              Nhận báo giá trọn gói ngay
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-editorial-gray p-6 border border-stone-200/80 space-y-3"
              >
                <span className="font-serif text-4xl font-semibold text-palace-gold">
                  {item.step}
                </span>
                <h3 className="font-semibold text-base text-stone-900">{item.title}</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gợi ý không gian đẹp nhất cho Thôi nôi / Sinh nhật */}
      <section className="py-18 lg:py-22 bg-editorial-cream">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
                [ KHÔNG GIAN GỢI Ý ]
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
                Các phòng &amp; hội trường được gia đình chọn nhiều nhất
              </h2>
            </div>
            <Link
              to="/he-thong-phong"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-palace-emerald hover:underline"
            >
              <span>Xem đủ {rooms.length} không gian</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedRooms.map((room) => (
              <div
                key={room.id}
                className="rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-xs hover:shadow-lg transition-all flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={room.coverImage}
                    alt={room.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-palace-emerald">
                      Tầng {room.floor} · {room.code}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-stone-900">{room.name}</h3>
                    <p className="text-xs text-stone-500 inline-flex items-center gap-1.5">
                      <FiUsers className="w-3.5 h-3.5 text-palace-emerald" />
                      {room.capacityLabel}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                    <Link
                      to={`/rooms/${room.slug}`}
                      className="text-xs font-semibold text-stone-700 hover:text-palace-emerald"
                    >
                      Chi tiết →
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleBookBirthday(room.code)}
                      className="px-3 py-1.5 rounded-lg bg-palace-emerald hover:bg-palace-green text-white text-xs font-semibold cursor-pointer"
                    >
                      Giữ phòng
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preview bộ sưu tập Decor 0 Đồng */}
      <section className="py-18 lg:py-22 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
                [ MẪU DECOR NỔI BẬT ]
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
                Bộ sưu tập concept Decor 0 Đồng thực tế
              </h2>
            </div>
            <Link
              to="/decor-0-dong"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-palace-emerald hover:underline"
            >
              <span>Xem tất cả {decorGallery.length} mẫu Decor</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDecors.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl overflow-hidden border border-stone-200/80 bg-white shadow-xs flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold text-palace-emerald">
                      {item.categoryLabel}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-stone-900">{item.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      selectDecorForBooking(item)
                      navigate('/lien-he')
                    }}
                    className="w-full py-2 rounded-lg border border-palace-emerald text-palace-emerald hover:bg-palace-emerald hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Chọn mẫu này cho tiệc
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
