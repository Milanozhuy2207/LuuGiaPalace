import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/auth/ProtectedRoute'
import ScrollToTop from './components/common/ScrollToTop'
import AdminLayout from './components/layout/AdminLayout'
import PublicLayout from './components/layout/PublicLayout'
import ToastContainer from './components/ui/ToastContainer'
import { AppStoreProvider } from './context/AppStoreContext'
import InquiriesPage from './pages/admin/InquiriesPage'
import LoginPage from './pages/admin/LoginPage'
import RoomsManagePage from './pages/admin/RoomsManagePage'
import UsersManagePage from './pages/admin/UsersManagePage'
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

const IS_DEMO_ADMIN_ENABLED = import.meta.env.VITE_ENABLE_DEMO_ADMIN === 'true'

export default function App() {
  return (
    <AppStoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <ToastContainer />
        <Routes>
          {/* Nhóm trang Khách hàng (Public Website — Multi-Page) */}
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

          {/* Nhóm trang Quản trị nội bộ — MẶC ĐỊNH TẮT trên bản công khai cho đến khi nối Auth máy chủ thật */}
          {IS_DEMO_ADMIN_ENABLED ? (
            <>
              <Route path="/admin/login" element={<LoginPage />} />
              <Route element={<ProtectedRoute allowedRoles={['admin', 'sale']} />}>
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Navigate to="inquiries" replace />} />
                  <Route path="inquiries" element={<InquiriesPage />} />
                  <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                    <Route path="rooms" element={<RoomsManagePage />} />
                    <Route path="users" element={<UsersManagePage />} />
                  </Route>
                </Route>
              </Route>
            </>
          ) : (
            <Route path="/admin/*" element={<AccessDeniedPage />} />
          )}

          {/* Trang hệ thống */}
          <Route path="/403" element={<AccessDeniedPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AppStoreProvider>
  )
}
