import HeroSliderSection from '../../components/home/HeroSliderSection'
import HomeBottomBookingSection from '../../components/home/HomeBottomBookingSection'
import {
  PandoraHallsBand,
  PandoraPromoBand,
  PandoraServicesBand,
} from '../../components/home/PandoraShowcaseSections'

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Opening Showcase: Ảnh thực tế chạy mượt + Thông tin cơ bản */}
      <HeroSliderSection />

      {/* 2. Khối Phòng Tiệc kiểu Pandora: thanh chữ dọc + 3 dải ảnh ngang tương tác */}
      <PandoraHallsBand />

      {/* 3. Khối Khám Phá kiểu Pandora: ảnh lớn trái + thẻ kính mờ tràn ranh giới (Giới thiệu · Tiệc bé · Thực đơn · Đánh giá) */}
      <PandoraServicesBand />

      {/* 4. Khối Ưu Đãi Đặc Quyền kiểu Pandora: ảnh nền toàn khổ + thẻ kính mờ 3 đặc quyền 0đ */}
      <PandoraPromoBand />

      {/* 5. Khối Đặt Bàn & Bản Đồ: Form Sinh nhật bé trai / bé gái + Google Maps 35 Nguyễn Đức Cảnh */}
      <HomeBottomBookingSection />
    </>
  )
}
