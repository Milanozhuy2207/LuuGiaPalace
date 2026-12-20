import { Analytics } from '@vercel/analytics/react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/common/ScrollToTop'
import PublicLayout from './components/layout/PublicLayout'
import ToastContainer from './components/ui/ToastContainer'
import { AppStoreProvider } from './context/AppStoreContext'
import AboutPage from './pages/public/AboutPage'
import BirthdayEventsPage from './pages/public/BirthdayEventsPage'
import BookingPage from './pages/public/BookingPage'
import CorporateEventsPage from './pages/public/CorporateEventsPage'
import DecorPage from './pages/public/DecorPage'
import HallsPage from './pages/public/HallsPage'
import HomePage from './pages/public/HomePage'
import MenuPage from './pages/public/MenuPage'
import PerksPage from './pages/public/PerksPage'
import PricingPage from './pages/public/PricingPage'
import PrivacyPolicyPage from './pages/public/PrivacyPolicyPage'
import RoomDetailPage from './pages/public/RoomDetailPage'
import TestimonialsPage from './pages/public/TestimonialsPage'
import VipRoomsPage from './pages/public/VipRoomsPage'
import AccessDeniedPage from './pages/system/AccessDeniedPage'
import NotFoundPage from './pages/system/NotFoundPage'

export default function App() {
  return (
    <AppStoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <ToastContainer />
        <Routes>
          {/* Website Khách hàng Lưu Gia Palace */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/gioi-thieu" element={<AboutPage />} />
            <Route path="/uu-dai" element={<PerksPage />} />
            <Route path="/bang-gia" element={<PricingPage />} />
            <Route path="/su-kien/thoi-noi-sinh-nhat" element={<BirthdayEventsPage />} />
            <Route path="/su-kien/hoi-nghi" element={<CorporateEventsPage />} />
            <Route path="/decor-0-dong" element={<DecorPage />} />
            <Route path="/he-thong-phong" element={<HallsPage />} />
            <Route path="/phong-vip" element={<VipRoomsPage />} />
            <Route path="/rooms/:slug" element={<RoomDetailPage />} />
            <Route path="/thuc-don" element={<MenuPage />} />
            <Route path="/khach-hang" element={<TestimonialsPage />} />
            <Route path="/lien-he" element={<BookingPage />} />
            <Route path="/chinh-sach-bao-mat" element={<PrivacyPolicyPage />} />
          </Route>

          {/* Đường dẫn nội bộ đã tách sang hệ thống quản trị riêng, không đóng gói trong bản công khai */}
          <Route path="/admin/*" element={<AccessDeniedPage />} />
          <Route path="/403" element={<AccessDeniedPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Analytics />
      </BrowserRouter>
    </AppStoreProvider>
  )
}
