import { useEffect, useState, type FormEvent } from 'react'
import { FiAlertCircle, FiArrowLeft, FiEye, FiEyeOff, FiLock, FiMail, FiShield } from 'react-icons/fi'
import { LuCrown } from 'react-icons/lu'
import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '../../context/useAppStore'

export default function LoginPage() {
  const { authUser, login } = useAppStore()
  const navigate = useNavigate()

  const [email, setEmail] = useState('admin@luugiapalace.vn')
  const [password, setPassword] = useState('Admin@123')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (authUser) {
      navigate('/admin/inquiries', { replace: true })
    }
  }, [authUser, navigate])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setErrorMessage('')
    const res = login(email, password)
    if (res.ok) {
      navigate('/admin/inquiries', { replace: true })
    } else {
      setErrorMessage(res.error)
    }
  }

  const handleQuickDemoLogin = (demoEmail: string, demoPassword: string) => {
    setEmail(demoEmail)
    setPassword(demoPassword)
    setErrorMessage('')
    const res = login(demoEmail, demoPassword)
    if (res.ok) {
      navigate('/admin/inquiries', { replace: true })
    } else {
      setErrorMessage(res.error)
    }
  }

  return (
    <div className="min-h-screen bg-editorial-cream flex items-center justify-center p-5 sm:p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-7 sm:p-10 shadow-xl border border-palace-gold/40 space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 rounded-xl bg-palace-dark text-palace-gold flex items-center justify-center shadow-sm">
            <LuCrown className="w-6 h-6" />
          </div>
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
            [ INTERNAL PORTAL ]
          </p>
          <h1 className="font-serif text-3xl font-semibold text-stone-900">Lưu Gia Palace</h1>
          <p className="text-xs sm:text-sm text-stone-500">
            Đăng nhập dành cho nhân viên Sale tư vấn, Lễ tân &amp; Quản trị viên
          </p>
        </div>

        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
            <FiAlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <label htmlFor="login-email" className="text-xs font-medium text-stone-700">
              Email công việc
            </label>
            <div className="relative">
              <FiMail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="sale@luugiapalace.vn"
                className="w-full h-11 pl-10 pr-4 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="login-password" className="text-xs font-medium text-stone-700">
              Mật khẩu
            </label>
            <div className="relative">
              <FiLock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="••••••••"
                className="w-full h-11 pl-10 pr-11 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full py-3 rounded-lg bg-palace-green hover:bg-palace-emerald text-white font-semibold text-sm flex items-center justify-center transition-colors shadow-sm cursor-pointer"
          >
            Đăng nhập vào hệ thống
          </button>
        </form>

        {/* Chọn nhanh tài khoản Demo test phân quyền Admin / Sale */}
        <div className="p-3.5 rounded-xl bg-editorial-cream border border-palace-gold/35 space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-palace-green flex items-center gap-1.5">
            <FiShield className="w-3.5 h-3.5 text-palace-emerald" />
            <span>Đăng nhập nhanh (Test phân quyền RBAC)</span>
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('admin@luugiapalace.vn', 'Admin@123')}
              className="px-3 py-2 rounded-lg bg-white border border-stone-200 hover:border-palace-emerald text-xs font-semibold text-palace-green cursor-pointer transition-colors"
            >
              Admin (Full quyền)
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('kiet.sale@luugiapalace.vn', 'Sale@123')}
              className="px-3 py-2 rounded-lg bg-white border border-stone-200 hover:border-palace-emerald text-xs font-semibold text-stone-700 cursor-pointer transition-colors"
            >
              Sale (Chỉ CRM)
            </button>
          </div>
        </div>

        <div className="pt-3 border-t border-stone-100 text-center">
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
