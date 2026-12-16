import PageHeroBanner from '../../components/common/PageHeroBanner'
import BookingContactSection from '../../components/home/BookingContactSection'

export default function BookingPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="RESERVATION · LIÊN HỆ & ĐẶT LỊCH"
        title="Đặt lịch xem phòng & Nhận báo giá ưu đãi trong 5 phút"
        subtitle="Chọn ngày, khung giờ, hạng phòng mong muốn — đội ngũ Sale Lưu Gia Palace sẽ kiểm tra lịch trống và gửi ngay mẫu Decor + thực đơn chi tiết qua Zalo."
        backgroundImage="/assets/spaces/vip-room-1.webp"
        breadcrumbs={[{ label: 'Liên hệ & Đặt lịch' }]}
      />

      <BookingContactSection />
    </div>
  )
}
