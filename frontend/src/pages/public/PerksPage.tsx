import PageHeroBanner from '../../components/common/PageHeroBanner'
import HomeBottomBookingSection from '../../components/home/HomeBottomBookingSection'
import PerksSection from '../../components/home/PerksSection'

export default function PerksPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="ƯU ĐÃI · KHÔNG PHỤ PHÍ"
        title="4 đặc quyền tặng kèm khi đặt tiệc Thôi nôi & Sinh nhật bé"
        subtitle="Decor tặng từ bill 6 triệu trở lên (chưa bao gồm thuế VAT), tặng Chú hề hoạt náo (tiệc ≥ 6 bàn), Free mang rượu nấu/rượu ngâm vào phòng và tư vấn báo giá trực tiếp qua Zalo."
        backgroundImage="/photos/spaces/vip-room-4.webp"
        breadcrumbs={[{ label: 'Ưu đãi' }]}
      />

      <PerksSection />
      <HomeBottomBookingSection />
    </div>
  )
}
