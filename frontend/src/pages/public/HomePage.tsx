import BookingContactSection from '../../components/home/BookingContactSection'
import DecorShowcaseSection from '../../components/home/DecorShowcaseSection'
import FeedbackBannerSection from '../../components/home/FeedbackBannerSection'
import HallSystemSection from '../../components/home/HallSystemSection'
import HeroSliderSection from '../../components/home/HeroSliderSection'
import IntroBentoSection from '../../components/home/IntroBentoSection'
import MenuFlipbookSection from '../../components/home/MenuFlipbookSection'

export default function HomePage() {
  return (
    <>
      <HeroSliderSection />
      <IntroBentoSection />
      <MenuFlipbookSection />
      <HallSystemSection />
      <DecorShowcaseSection />
      <FeedbackBannerSection />
      <BookingContactSection />
    </>
  )
}
