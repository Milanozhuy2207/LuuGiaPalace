import { FiExternalLink, FiGrid, FiLogOut, FiPhoneIncoming, FiUsers } from 'react-icons/fi'
import { Link, NavLink, Outlet } from 'react-router-dom'

export default function AdminLayout() {
  // TODO [LOGIC - FEN]:
  // 1. Bọc route /admin bằng <ProtectedRoute allowedRoles={['admin', 'sale']} /> ở Giai đoạn 4
  // 2. Ẩn mục "Quản lý 10 Hạng phòng" & "Nhân viên Sale" nếu user.role === 'sale'
  // 3. Viết hàm handleLogout gọi API POST /api/auth/logout để thu hồi Refresh Token

  const navItems = [
    { to: '/admin/inquiries', label: 'Khách tư vấn', badge: '02 mới', icon: FiPhoneIncoming },
    { to: '/admin/rooms', label: 'Quản lý 10 Hạng phòng', icon: FiGrid },
    { to: '/admin/users', label: 'Nhân viên Sale (Admin)', icon: FiUsers },
  ]

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-editorial-gray text-stone-900">
      {/* Sidebar bên trái chuẩn Figma Screen 04 */}
      <aside className="w-full lg:w-68 bg-palace-dark text-white p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-8">
          <div className="flex items-center justify-between lg:block">
            <div>
              <h1 className="font-serif text-2xl font-semibold text-palace-gold tracking-wide">
                LƯU GIA PORTAL
              </h1>
              <p className="mt-0.5 text-xs text-stone-400">Hệ thống Quản trị Sale &amp; Admin</p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-palace-gold hover:underline lg:mt-3"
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
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-palace-gold text-palace-dark text-[11px] font-bold">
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
            <div>
              <p className="text-sm font-semibold text-white">Nguyễn Minh Anh</p>
              <p className="text-[11px] text-palace-gold">Role: Admin / Sale Trưởng</p>
            </div>
            <Link
              to="/admin/login"
              title="Đăng xuất"
              className="p-2 rounded-lg text-stone-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <FiLogOut className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Vùng làm việc chính */}
      <main className="flex-1 p-6 lg:p-8 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  )
}
