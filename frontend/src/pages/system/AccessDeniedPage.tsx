import { FiArrowLeft, FiLock } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const IS_DEMO_ADMIN_ENABLED = import.meta.env.VITE_ENABLE_DEMO_ADMIN === 'true'

export default function AccessDeniedPage() {
  return (
    <div className="min-h-screen bg-editorial-gray flex items-center justify-center p-6">
      <div className="max-w-lg w-full rounded-2xl bg-white p-8 sm:p-10 shadow-xl border border-amber-200 text-center space-y-5">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-50 text-amber-700 border border-palace-gold/50 flex items-center justify-center">
          <FiLock className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-amber-700">
            403 · KHU VỰC NỘI BỘ
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
            {IS_DEMO_ADMIN_ENABLED
              ? 'Bạn không có quyền truy cập mục này'
              : 'Khu vực quản trị không mở công khai'}
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">
            {IS_DEMO_ADMIN_ENABLED
              ? 'Khu vực quản lý hạng phòng và tài khoản nhân sự chỉ dành cho vai trò Quản trị viên (Admin). Nhân viên Sale vui lòng quay lại mục chăm sóc khách tư vấn.'
              : 'Trang quản trị nội bộ của Lưu Gia Palace được khóa trên website công khai nhằm bảo vệ dữ liệu khách hàng. Vui lòng quay lại trang chính.'}
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          {IS_DEMO_ADMIN_ENABLED && (
            <Link
              to="/admin/inquiries"
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-palace-green hover:bg-palace-emerald text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>Về mục Khách tư vấn</span>
            </Link>
          )}
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-palace-green hover:bg-palace-emerald text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Về Trang chủ Lưu Gia Palace</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
