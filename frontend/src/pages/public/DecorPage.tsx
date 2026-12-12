import { FiCheckCircle } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import DecorShowcaseSection from '../../components/home/DecorShowcaseSection'

const DECOR_INCLUDED_ITEMS = [
  'Phông Backdrop in tên bé / chủ tiệc thiết kế theo tông màu chọn sẵn',
  'Cổng bóng bay nghệ thuật phối màu pastel hoặc hoàng gia đồng bộ',
  'Mô hình Chibi, trụ bánh Gallery trưng bày khung ảnh gia đình',
  'Hỗ trợ lắp đặt hoàn thiện trước giờ đón khách 60 phút, không phụ phí',
]

export default function DecorPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="SỰ KIỆN · DECOR 0 ĐỒNG"
        title="Bộ sưu tập trang trí tiệc Decor 0 Đồng thực tế"
        subtitle="Chọn trực tiếp mẫu trang trí đã thi công tại Lưu Gia Palace — miễn phí trọn gói cho hóa đơn chưa thuế từ 6.000.000đ và tặng thêm Chú hề hoạt náo cho tiệc từ 6 bàn."
        backgroundImage="/assets/decor/decor-08.jpg"
        breadcrumbs={[{ label: 'Sự kiện', to: '/he-thong-phong' }, { label: 'Decor 0 Đồng' }]}
      />

      {/* Toàn bộ Gallery lọc mẫu + Lightbox + nút Chọn mẫu chuyển sang /lien-he */}
      <DecorShowcaseSection />

      {/* Chi tiết hạng mục trong gói Decor 0 Đồng */}
      <section className="py-16 bg-editorial-cream border-t border-stone-200/80">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
              [ QUYỀN LỢI TRỌN GÓI ]
            </p>
            <h2 className="font-serif text-3xl sm:text-[38px] font-medium text-stone-900">
              Gói Decor 0 Đồng bao gồm những gì?
            </h2>
            <ul className="space-y-2.5 text-sm text-stone-700 pt-1">
              {DECOR_INCLUDED_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <FiCheckCircle className="w-4 h-4 text-palace-emerald shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-palace-dark text-white p-7 border border-palace-gold/35 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-palace-gold">
              TƯ VẤN CONCEPT RIÊNG
            </p>
            <h3 className="font-serif text-2xl font-medium">
              Bạn muốn phối màu hoặc in mẫu theo ý tưởng riêng của gia đình?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Gửi ảnh bé hoặc tông màu yêu thích để đội ngũ Lưu Gia tư vấn và lên mẫu Backdrop phù
              hợp nhất với phòng tiệc bạn chọn.
            </p>
            <Link
              to="/lien-he"
              className="inline-flex items-center justify-center w-full py-3 rounded-lg bg-palace-emerald hover:bg-palace-green text-white text-sm font-semibold transition-colors"
            >
              Đặt lịch &amp; gửi yêu cầu Decor ngay
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
