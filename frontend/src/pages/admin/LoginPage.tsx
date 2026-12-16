import { useState, type FormEvent } from 'react'
import { FiAlertCircle, FiLock, FiMail } from 'react-icons/fi'
import { LuCrown } from 'react-icons/lu'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAppStore } from '../../context/useAppStore'

export default function LoginPage() {
  const { authUser, login } = useAppStore()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  if (authUser) {
    return <Navigate to="/admin/inquiries" replace />
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    if (!email.trim() || !password) {
      setErrorMsg('Vui lòng nhập đầy đủ email và mật khẩu.')
      return
    }

    const res = login(email, password)
    if (!res.ok) {
      setErrorMsg(res.error ?? 'Đăng nhập thất bại.')
      return
    }
    navigate('/admin/inquiries', { replace: true })
  }

  return (
    <div className="min-h-screen bg-palace-dark flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-palace-emerald/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-palace-gold/10 blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-palace-gold/30 p-7 sm:p-9 relative z-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-palace-dark text-palace-gold mx-auto flex items-center justify-center shadow-md">
            <LuCrown className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-stone-900">Lưu Gia Portal</h1>
          <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 inline-block">
            Chế độ Demo nội bộ — Dữ liệu giả lập (chưa kết nối Auth máy chủ)
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="login-email" className="block text-xs font-semibold text-stone-700">
              Email nội bộ
            </label>
            <div className="relative">
              <FiMail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo.admin@example.com"
                autoComplete="username"
                className="w-full h-11 pl-10 pr-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="login-password" className="block text-xs font-semibold text-stone-700">
              Mật khẩu
            </label>
            <div className="relative">
              <FiLock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Nhập mật khẩu được cấp"
                autoComplete="current-password"
                className="w-full h-11 pl-10 pr-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
              <FiAlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-palace-green hover:bg-palace-emerald text-white text-sm font-semibold shadow-md transition-colors cursor-pointer"
          >
            Đăng nhập hệ thống
          </button>
        </form>

        <div className="text-center pt-1">
          <Link to="/" className="text-xs font-medium text-palace-emerald hover:underline">
            ← Quay lại Website khách hàng Lưu Gia Palace
          </Link>
        </div>
      </div>
    </div>
  )
}
