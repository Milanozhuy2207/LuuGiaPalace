import BrandIntroSection from '../../components/home/BrandIntroSection'
import DecorPricingSection from '../../components/home/DecorPricingSection'
import DecorShowcaseSection from '../../components/home/DecorShowcaseSection'
import FeedbackBannerSection from '../../components/home/FeedbackBannerSection'
import HallSystemSection from '../../components/home/HallSystemSection'
import HeroSliderSection from '../../components/home/HeroSliderSection'
import HomeBottomBookingSection from '../../components/home/HomeBottomBookingSection'
import MenuFlipbookSection from '../../components/home/MenuFlipbookSection'
import PerksSection from '../../components/home/PerksSection'

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Slider Xanh Ngọc + Thanh giữ ngày nhanh chuẩn Ảnh 4 */}
      <HeroSliderSection />

      {/* 2. Giới thiệu Lưu Gia Palace — đưa lên đầu phần nội dung main */}
      <BrandIntroSection />

      {/* 3. 4 đặc quyền, không phụ phí chuẩn Ảnh 3 */}
      <PerksSection />

      {/* 4. Bảng giá thành mẫu Decor (ẩn bảng phụ kiện đi kèm ở trang chủ) */}
      <DecorPricingSection showAddonsTable={false} />

      {/* 5. Bộ sưu tập Decor 0 Đồng chuẩn Ảnh 2 */}
      <DecorShowcaseSection defaultLimit={8} />

      {/* 6. Hệ thống 10 phòng tiệc (Tầng 1 & Tầng 5 – 7) */}
      <HallSystemSection />

      {/* 7. Thực đơn chuyển danh mục chuẩn bố cục Poseidon (màu Xanh Ngọc & Vàng Gold Lưu Gia, không giá) */}
      <MenuFlipbookSection showFullPageLink />

      {/* 8. Phản hồi phụ huynh */}
      <FeedbackBannerSection />

      {/* 9. Khối Đặt bàn tiệc cho bé cuối Trang chủ chuẩn Ảnh 1 (Sinh nhật bé trai / bé gái) */}
      <HomeBottomBookingSection />
    </>
  )
}
