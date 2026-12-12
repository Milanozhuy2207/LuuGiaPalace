import { FiArrowLeft, FiHome } from 'react-icons/fi'
import { LuCrown } from 'react-icons/lu'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-editorial-cream flex items-center justify-center p-6">
      <div className="max-w-lg w-full rounded-2xl bg-white p-8 sm:p-10 shadow-xl border border-palace-gold/40 text-center space-y-5">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-palace-dark text-palace-gold flex items-center justify-center shadow-md">
          <LuCrown className="w-7 h-7" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-palace-emerald">
            LỖI 404 · KHÔNG TÌM THẤY TRANG
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
            Đường dẫn không tồn tại
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">
            Trang không gian hoặc đường dẫn bạn truy cập hiện không có trên hệ thống Lưu Gia Palace.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-palace-emerald hover:bg-palace-green text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <FiHome className="w-4 h-4" />
            <span>Về trang chủ</span>
          </Link>
          <Link
            to="/he-thong-phong"
            className="w-full sm:w-auto px-6 py-3 rounded-lg border border-stone-200 hover:border-palace-emerald text-stone-700 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>Xem 10 hạng phòng</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
