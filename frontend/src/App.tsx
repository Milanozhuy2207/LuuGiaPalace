import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from './components/layout/AdminLayout'
import PublicLayout from './components/layout/PublicLayout'
import InquiriesPage from './pages/admin/InquiriesPage'
import LoginPage from './pages/admin/LoginPage'
import RoomsManagePage from './pages/admin/RoomsManagePage'
import UsersManagePage from './pages/admin/UsersManagePage'
import HomePage from './pages/public/HomePage'
import RoomDetailPage from './pages/public/RoomDetailPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Phân hệ Khách hàng (Public) */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/rooms/:slug" element={<RoomDetailPage />} />
        </Route>

        {/* Phân hệ Nội bộ (Sale & Admin) */}
        <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="inquiries" replace />} />
          <Route path="inquiries" element={<InquiriesPage />} />
          <Route path="rooms" element={<RoomsManagePage />} />
          <Route path="users" element={<UsersManagePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
