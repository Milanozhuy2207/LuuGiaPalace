import PageHeroBanner from '../../components/common/PageHeroBanner'
import DecorPricingSection from '../../components/home/DecorPricingSection'
import PerksSection from '../../components/home/PerksSection'

export default function PricingPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="BẢNG GIÁ · DECOR & ƯU ĐÃI"
        title="Bảng giá thành mẫu Decor Thôi nôi & Sinh nhật bé"
        subtitle="Niêm yết rõ giá trị từng gói mẫu Decor (Tiêu chuẩn, Nâng cao 3D, Thiết kế độc quyền) cùng danh sách phụ kiện & đặc quyền 0đ không phụ phí tại Lưu Gia Palace."
        backgroundImage="/assets/decor/decor-10.webp"
        breadcrumbs={[{ label: 'Bảng giá Decor' }]}
      />

      <DecorPricingSection />
      <PerksSection />
    </div>
  )
}
