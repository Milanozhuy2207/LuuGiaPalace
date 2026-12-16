import { useState } from 'react'
import {
  FiExternalLink,
  FiGrid,
  FiLogOut,
  FiMenu,
  FiPhoneIncoming,
  FiUsers,
  FiX,
} from 'react-icons/fi'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAppStore } from '../../context/useAppStore'

export default function AdminLayout() {
  const { authUser, logout, inquiries } = useAppStore()
  const navigate = useNavigate()
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false)

  const newLeadsCount = inquiries.filter((i) => i.status === 'new').length
  const isAdmin = authUser?.role === 'admin'

  const allNavItems = [
    {
      to: '/admin/inquiries',
      label: 'Khách tư vấn',
      shortLabel: 'Khách tư vấn',
      badge: newLeadsCount > 0 ? `${String(newLeadsCount).padStart(2, '0')} mới` : undefined,
      shortBadge: newLeadsCount > 0 ? String(newLeadsCount) : undefined,
      icon: FiPhoneIncoming,
      adminOnly: false,
    },
    {
      to: '/admin/rooms',
      label: 'Quản lý 10 Hạng phòng',
      shortLabel: '10 Hạng phòng',
      icon: FiGrid,
      adminOnly: true,
    },
    {
      to: '/admin/users',
      label: 'Nhân viên Sale (Admin)',
      shortLabel: 'Nhân sự',
      icon: FiUsers,
      adminOnly: true,
    },
  ]

  const navItems = allNavItems.filter((item) => !item.adminOnly || isAdmin)

  const handleLogout = () => {
    setIsMobileDrawerOpen(false)
    logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-editorial-gray text-stone-900">
      {/* MOBILE / TABLET COMPACT TOP BAR (< lg) */}
      <header className="lg:hidden sticky top-0 z-40 bg-palace-dark text-white border-b border-palace-gold/25 shadow-md">
        <div className="px-4 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-serif text-lg font-semibold text-palace-gold tracking-wide whitespace-nowrap">
              LƯU GIA PORTAL
            </span>
            <span className="px-2 py-0.5 rounded-full bg-palace-green text-palace-gold text-[10px] font-semibold border border-palace-gold/30 whitespace-nowrap">
              {isAdmin ? 'Admin' : 'Sale'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              to="/"
              title="Xem trang khách"
              className="p-2 rounded-lg text-stone-300 hover:text-palace-gold hover:bg-white/10 transition-colors"
            >
              <FiExternalLink className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              title="Đăng xuất"
              className="p-2 rounded-lg text-stone-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <FiLogOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen((v) => !v)}
              aria-label="Mở thông tin tài khoản"
              aria-expanded={isMobileDrawerOpen}
              className="p-2 rounded-lg text-stone-200 hover:bg-white/10 cursor-pointer"
            >
              {isMobileDrawerOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Thanh tab điều hướng nhanh gọn 1 chạm trên Mobile */}
        <nav
          className={`px-3 pb-2.5 grid gap-1.5 ${
            navItems.length === 1 ? 'grid-cols-1' : 'grid-cols-3'
          }`}
        >
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-[11.5px] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-palace-green text-palace-gold font-semibold border border-palace-gold/50'
                      : 'text-stone-300 bg-white/5 hover:text-white'
                  }`
                }
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{item.shortLabel}</span>
                {item.shortBadge && (
                  <span className="px-1.5 py-0.2 rounded-full bg-palace-gold text-palace-dark text-[10px] font-bold shrink-0">
                    {item.shortBadge}
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* Panel thông tin tài khoản xổ xuống trên Mobile */}
        {isMobileDrawerOpen && (
          <div className="px-4 py-3 bg-palace-green/95 border-t border-white/10 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {authUser?.fullName ?? 'Nhân viên'}
              </p>
              <p className="text-[11px] text-palace-gold truncate">{authUser?.email}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-medium cursor-pointer shrink-0"
            >
              Đăng xuất
            </button>
          </div>
        )}
      </header>

      {/* DESKTOP SIDEBAR (lg+) */}
      <aside className="hidden lg:flex lg:w-68 lg:sticky lg:top-0 lg:h-screen bg-palace-dark text-white p-6 flex-col justify-between shrink-0">
        <div className="space-y-8">
          <div>
            <h1 className="font-serif text-2xl font-semibold text-palace-gold tracking-wide">
              LƯU GIA PORTAL
            </h1>
            <p className="mt-0.5 text-xs text-stone-400">Hệ thống Quản trị Sale &amp; Admin</p>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-palace-gold hover:underline mt-3"
            >
              <span>Xem trang khách</span>
              <FiExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-colors ${
                      isActive
                        ? 'bg-palace-green text-palace-gold font-semibold border border-palace-gold/50'
                        : 'text-stone-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-palace-gold text-palace-dark text-[11px] font-bold shrink-0">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              )
            })}
          </nav>
        </div>

        {/* Khối tài khoản đang đăng nhập */}
        <div className="mt-8 pt-4 border-t border-white/10">
          <div className="p-3.5 rounded-xl bg-palace-green/90 border border-white/10 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {authUser?.fullName ?? 'Nhân viên Sale Demo 01'}
              </p>
              <p className="text-[11px] text-palace-gold">
                Role: {isAdmin ? 'Admin / Quản trị viên' : 'Sale Tư vấn / Lễ tân'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Đăng xuất"
              className="p-2 rounded-lg text-stone-300 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
            >
              <FiLogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Vùng làm việc chính */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  )
}
