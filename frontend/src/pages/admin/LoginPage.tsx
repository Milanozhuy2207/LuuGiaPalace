import { FiArrowLeft, FiLock, FiMail } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function LoginPage() {
  // TODO [LOGIC - FEN]:
  // 1. Dùng React Hook Form / useState quản lý email & password
  // 2. Gọi API POST /api/auth/login -> Lưu Access Token + thông tin role ('admin' | 'sale')
  // 3. Sau khi đăng nhập thành công, navigate('/admin/inquiries')

  return (
    <div className="min-h-screen bg-editorial-cream flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 sm:p-10 shadow-xl border border-palace-gold/40 space-y-6">
        <div className="text-center space-y-2">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
            [ INTERNAL PORTAL ]
          </p>
          <h1 className="font-serif text-3xl font-semibold text-stone-900">Lưu Gia Palace</h1>
          <p className="text-xs sm:text-sm text-stone-500">
            Đăng nhập dành cho nhân viên Sale tư vấn, Lễ tân &amp; Quản trị viên
          </p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-stone-700">Email công việc</label>
            <div className="relative">
              <FiMail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder="sale@luugiapalace.vn"
                className="w-full h-11 pl-10 pr-4 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-stone-700">Mật khẩu</label>
            <div className="relative">
              <FiLock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full h-11 pl-10 pr-4 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
          </div>

          <Link
            to="/admin/inquiries"
            className="mt-2 w-full py-3 rounded-lg bg-palace-green hover:bg-palace-emerald text-white font-semibold text-sm flex items-center justify-center transition-colors shadow-sm"
          >
            Đăng nhập vào hệ thống
          </Link>
        </form>

        <div className="pt-4 border-t border-stone-100 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-palace-emerald"
          >
            <FiArrowLeft className="w-3.5 h-3.5" />
            Quay về trang chủ Lưu Gia Palace
          </Link>
        </div>
      </div>
    </div>
  )
}
