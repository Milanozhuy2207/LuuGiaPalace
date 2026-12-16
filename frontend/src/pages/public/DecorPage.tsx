import { useSearchParams } from 'react-router-dom'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import DecorPricingSection from '../../components/home/DecorPricingSection'
import DecorShowcaseSection from '../../components/home/DecorShowcaseSection'

export default function DecorPage() {
  const [searchParams] = useSearchParams()
  const typeParam = searchParams.get('type') ?? 'all'

  return (
    <div>
      <PageHeroBanner
        eyebrow="SỰ KIỆN · DECOR 0 ĐỒNG"
        title="Bộ sưu tập & Bảng giá mẫu Decor Thôi nôi, Sinh nhật bé"
        subtitle="Chọn trực tiếp mẫu trang trí đã thi công tại Lưu Gia Palace — miễn phí trọn gói Decor 0đ cho hóa đơn chưa thuế từ 6.000.000đ và tặng Chú hề hoạt náo cho tiệc từ 6 bàn."
        backgroundImage="/assets/decor/decor-08.webp"
        breadcrumbs={[{ label: 'Sự kiện', to: '/he-thong-phong' }, { label: 'Decor 0 Đồng' }]}
      />

      {/* Toàn bộ Gallery 10 mẫu Decor thật + lọc Bé gái / Bé trai / Sinh nhật */}
      <DecorShowcaseSection key={typeParam} defaultLimit={12} />

      {/* Bảng giá chi tiết gói Decor & hạng mục phụ kiện */}
      <DecorPricingSection />
    </div>
  )
}
