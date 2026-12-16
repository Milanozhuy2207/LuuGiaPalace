import { FiCheckCircle } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import MenuFlipbookSection from '../../components/home/MenuFlipbookSection'
import { useAppStore } from '../../context/useAppStore'

const SUGGESTED_SETS = [
  {
    name: 'Set Tiệc Gia Đình & Phòng VIP',
    badge: 'Phổ biến nhất cho V1 – V7',
    highlights: [
      'Khai vị súp hải sản & nộm đặc sản Hải Phòng',
      'Nem cua bể, tôm sú hấp / nướng, hải sản tươi sống theo mùa',
      'Chỉ từ 2–3 bàn đạt định mức hóa đơn nhận ngay Free Decor 0 Đồng',
    ],
    eventType: 'vip',
  },
  {
    name: 'Set Tiệc Thôi Nôi & Sinh Nhật',
    badge: 'Tặng Decor + Chú hề (≥ 6 bàn)',
    highlights: [
      'Thực đơn cân bằng cho cả người lớn và món riêng cho bé yêu thích',
      'Hải sản tươi sống chế biến nóng trực tiếp tại bếp Lưu Gia',
      'Miễn phí mang rượu nấu, rượu ngâm vào phòng tiệc',
    ],
    eventType: 'thoi-noi',
  },
  {
    name: 'Set Đại Tiệc Gia Đình & Hội Trường Lớn',
    badge: 'Hội trường lớn (Tầng 5 & 7)',
    highlights: [
      'Thực đơn tiệc sang trọng phục vụ đồng loạt cho tiệc lớn trên 50 khách',
      'Tặng trọn gói Decor in tên bé & Chú hề hoạt náo vui nhộn',
      'Hỗ trợ thiết kế thực đơn linh hoạt theo khẩu vị & yêu cầu riêng',
    ],
    eventType: 'thoi-noi',
  },
]

export default function MenuPage() {
  const { prefillBooking } = useAppStore()
  const navigate = useNavigate()

  const handleRequestMenuSet = (setName: string, eventType: string) => {
    prefillBooking({
      eventType,
      note: `Nhờ Sale gửi bảng thực đơn chi tiết cho gói "${setName}" qua Zalo.`,
    })
    navigate('/lien-he')
  }

  return (
    <div>
      <PageHeroBanner
        eyebrow="CULINARY · ẨM THỰC HẢI PHÒNG"
        title="Thực đơn 27 trang Hải sản tươi sống & Đặc sản tiệc"
        subtitle="Khám phá danh mục hơn 100 món hải sản tươi sống, đặc sản Hải Phòng & món ngon cho bé. Sale sẽ tư vấn thực đơn và báo giá mâm tiệc trực tiếp theo số bàn của gia đình."
        backgroundImage="/assets/spaces/food-seafood-1.webp"
        breadcrumbs={[{ label: 'Thực đơn' }]}
      />

      {/* Dải ảnh đặc sản hải sản thực tế từ bếp Lưu Gia */}
      <section className="py-12 bg-white border-b border-stone-200/70">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative rounded-2xl overflow-hidden h-64 sm:h-72 shadow-md group">
            <img
              src="/assets/spaces/food-seafood-1.webp"
              alt="Ghẹ biển tươi sống hấp nóng tại Lưu Gia Palace"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-palace-dark/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-palace-gold">
                HẢI SẢN TƯƠI SỐNG HẢI PHÒNG
              </p>
              <p className="font-serif text-2xl font-medium">
                Ghẹ biển hấp nóng &amp; Đặc sản lên bàn chuẩn vị
              </p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden h-64 sm:h-72 shadow-md group">
            <img
              src="/assets/spaces/food-seafood-2.webp"
              alt="Tôm hùm bỏ lò phô mai đặc sản tiệc Lưu Gia Palace"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-palace-dark/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-palace-gold">
                MÓN ĐẠI TIỆC THƯỢNG HẠNG
              </p>
              <p className="font-serif text-2xl font-medium">
                Tôm hùm bỏ lò phô mai phục vụ trực tiếp từ bếp
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bàn đọc Flipbook tương tác đầy đủ */}
      <MenuFlipbookSection />

      {/* Gợi ý 3 mức Set Menu tiêu biểu */}
      <section className="py-18 lg:py-22 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
              [ GỢI Ý MÂM TIỆC THEO QUY MÔ ]
            </p>
            <h2 className="font-serif text-3xl sm:text-[40px] font-medium text-stone-900">
              Tham khảo 3 nhóm Set Menu tiệc phổ biến
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUGGESTED_SETS.map((set) => (
              <div
                key={set.name}
                className="rounded-2xl bg-editorial-cream/60 border border-stone-200/80 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-palace-emerald/50 transition-colors"
              >
                <div className="space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-white border border-palace-gold/50 text-[11px] font-semibold text-amber-900">
                    {set.badge}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-stone-900">{set.name}</h3>
                  <ul className="space-y-2 pt-2 text-xs sm:text-sm text-stone-600">
                    {set.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <FiCheckCircle className="w-4 h-4 text-palace-emerald shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleRequestMenuSet(set.name, set.eventType)}
                  className="w-full py-3 rounded-lg bg-palace-green hover:bg-palace-emerald text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  Nhận thực đơn chi tiết qua Zalo
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
