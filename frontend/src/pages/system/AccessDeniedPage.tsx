import { FiArrowLeft, FiLock } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function AccessDeniedPage() {
  // TODO [LOGIC - FEN]: Ở Giai đoạn 4, chuyển hướng user về trang này khi <ProtectedRoute allowedRoles={['admin']} />
  // phát hiện tài khoản role 'sale' cố truy cập /admin/rooms hoặc /admin/users.
  return (
    <div className="min-h-screen bg-editorial-gray flex items-center justify-center p-6">
      <div className="max-w-lg w-full rounded-2xl bg-white p-8 sm:p-10 shadow-xl border border-amber-200 text-center space-y-5">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-50 text-amber-700 border border-palace-gold/50 flex items-center justify-center">
          <FiLock className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-amber-700">
            LỖI 403 · GIỚI HẠN PHÂN QUYỀN
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
            Bạn không có quyền truy cập mục này
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">
            Khu vực quản lý hạng phòng và tài khoản nhân sự chỉ dành cho vai trò{' '}
            <strong>Quản trị viên (Admin)</strong>. Nhân viên Sale vui lòng quay lại mục chăm sóc
            khách tư vấn.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/admin/inquiries"
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-palace-green hover:bg-palace-emerald text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Về mục Khách tư vấn</span>
          </Link>
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 rounded-lg border border-stone-200 hover:border-palace-emerald text-stone-700 text-sm font-medium inline-flex items-center justify-center transition-colors"
          >
            Về trang khách hàng
          </Link>
        </div>
      </div>
    </div>
  )
}
