import { useState, type FormEvent } from 'react'
import { FiAlertCircle, FiChevronDown, FiUserPlus, FiX } from 'react-icons/fi'
import { useAppStore, type StaffRole } from '../../context/useAppStore'

interface UserFormModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function UserFormModal({ isOpen, onClose }: UserFormModalProps) {
  const { createStaff } = useAppStore()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState<StaffRole>('sale')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (!isOpen) return null

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError('Vui lòng nhập đầy đủ họ tên, email và số điện thoại.')
      return
    }
    if (password.length < 8) {
      setError('Mật khẩu khởi tạo cần tối thiểu 8 ký tự.')
      return
    }

    const res = createStaff({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      role,
      password,
    })

    if (!res.ok) {
      setError(res.error)
      return
    }

    setFullName('')
    setEmail('')
    setPhone('')
    setPassword('')
    setRole('sale')
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-palace-dark/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-palace-gold/40 overflow-hidden">
        <div className="px-6 py-4 bg-editorial-cream border-b border-stone-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-palace-green text-palace-gold flex items-center justify-center">
              <FiUserPlus className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-semibold text-palace-green">
                Tạo tài khoản nhân sự mới
              </h3>
              <p className="text-xs text-stone-500">
                Cấp quyền đăng nhập cho Sale tư vấn, Lễ tân hoặc Admin
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="p-2 rounded-lg text-stone-500 hover:bg-stone-200/70 cursor-pointer"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <form className="p-6 space-y-4" onSubmit={handleSubmit}>
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
              <FiAlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-700">Họ và tên nhân viên *</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="VD: Nguyễn Thu Trang"
              className="w-full h-10 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Email đăng nhập *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="trang.sale@luugiapalace.vn"
                className="w-full h-10 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Số điện thoại *</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09xx xxx xxx"
                className="w-full h-10 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Vai trò (Role) *</label>
              <div className="relative">
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as StaffRole)}
                  className="w-full h-10 pl-3.5 pr-9 rounded-lg bg-white border border-stone-200 text-sm appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                >
                  <option value="sale">Sale Tư vấn / Lễ tân</option>
                  <option value="admin">Quản trị viên (Admin)</option>
                </select>
                <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Mật khẩu khởi tạo *</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tối thiểu 8 ký tự"
                className="w-full h-10 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-stone-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-stone-200 text-stone-600 text-xs sm:text-sm font-medium hover:bg-stone-50 cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-palace-green hover:bg-palace-emerald text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Cấp tài khoản
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
