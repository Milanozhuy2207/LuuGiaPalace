import { useState } from 'react'
import { FiKey, FiLock, FiMail, FiPhone, FiShield, FiUnlock, FiUserPlus } from 'react-icons/fi'
import UserFormModal from '../../components/admin/UserFormModal'
import { useAppStore } from '../../context/useAppStore'

export default function UsersManagePage() {
  const {
    staff,
    authUser,
    toggleStaffStatus,
    toggleStaffRole,
    resetStaffPassword,
    pushToast,
  } = useAppStore()
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  const handleToggleLock = (id: string) => {
    if (authUser?.id === id) {
      pushToast('Không thể tự khóa tài khoản Quản trị viên đang đăng nhập!', 'error')
      return
    }
    toggleStaffStatus(id)
  }

  const handleToggleRole = (id: string) => {
    if (authUser?.id === id) {
      pushToast('Không thể tự hạ quyền tài khoản Quản trị viên đang đăng nhập!', 'error')
      return
    }
    toggleStaffRole(id)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-palace-green">
            Quản Lý Nhân Sự Nội Bộ (Admin &amp; Sale Tư Vấn)
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-stone-500">
            Cấp tài khoản cho Sale / Lễ tân tiếp nhận khách đặt phòng và phân quyền truy cập
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-palace-green text-white text-xs sm:text-sm font-medium hover:bg-palace-emerald cursor-pointer shrink-0 whitespace-nowrap shadow-xs"
        >
          <FiUserPlus className="w-4 h-4 shrink-0" />
          <span>Tạo tài khoản nhân viên</span>
        </button>
      </div>

      {/* MOBILE CARD VIEW (< md) */}
      <div className="space-y-3.5 md:hidden">
        {staff.map((member) => (
          <div
            key={member.id}
            className="rounded-2xl bg-white p-4 border border-stone-200/80 shadow-xs space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-stone-900">{member.fullName}</h3>
                <span
                  className={`mt-1 inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                    member.role === 'admin'
                      ? 'bg-amber-50 text-amber-800'
                      : 'bg-blue-50 text-blue-700'
                  }`}
                >
                  {member.role === 'admin' ? 'Quản trị viên (Admin)' : 'Sale Tư vấn / Lễ tân'}
                </span>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap ${
                  member.isActive
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-red-50 text-red-700'
                }`}
              >
                {member.isActive ? 'Đang hoạt động' : 'Đã khóa'}
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-stone-600">
              <p className="flex items-center gap-2">
                <FiMail className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                <span className="truncate">{member.email}</span>
              </p>
              <p className="flex items-center gap-2">
                <FiPhone className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                <span>{member.phone}</span>
              </p>
            </div>

            <div className="pt-2.5 border-t border-stone-100 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => handleToggleRole(member.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:border-palace-emerald hover:text-palace-emerald cursor-pointer"
              >
                <FiShield className="w-3.5 h-3.5" />
                Đổi quyền
              </button>
              <button
                type="button"
                onClick={() => resetStaffPassword(member.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:border-amber-500 hover:text-amber-700 cursor-pointer"
              >
                <FiKey className="w-3.5 h-3.5" />
                Đặt lại MK
              </button>
              <button
                type="button"
                onClick={() => handleToggleLock(member.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border text-xs font-medium cursor-pointer ${
                  member.isActive
                    ? 'border-red-200 text-red-600 hover:bg-red-50'
                    : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                {member.isActive ? (
                  <>
                    <FiLock className="w-3.5 h-3.5" />
                    Khóa
                  </>
                ) : (
                  <>
                    <FiUnlock className="w-3.5 h-3.5" />
                    Mở khóa
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP TABLE VIEW (md+) */}
      <div className="hidden md:block rounded-2xl bg-white border border-stone-200/80 shadow-xs overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-stone-200 bg-editorial-cream/60 text-xs uppercase tracking-wider text-stone-500">
              <th className="py-3.5 px-4 whitespace-nowrap">Nhân viên</th>
              <th className="py-3.5 px-4 whitespace-nowrap">Liên hệ</th>
              <th className="py-3.5 px-4 whitespace-nowrap">Vai trò (Role)</th>
              <th className="py-3.5 px-4 whitespace-nowrap">Trạng thái</th>
              <th className="py-3.5 px-4 text-right whitespace-nowrap">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {staff.map((member) => (
              <tr key={member.id} className="hover:bg-stone-50/80">
                <td className="py-3.5 px-4 font-semibold text-stone-900 whitespace-nowrap">
                  {member.fullName}
                  {authUser?.id === member.id && (
                    <span className="ml-2 text-[10px] font-semibold uppercase tracking-wider text-palace-emerald">
                      (Bạn)
                    </span>
                  )}
                </td>
                <td className="py-3.5 px-4">
                  <p className="text-sm text-stone-700 leading-tight">{member.email}</p>
                  <p className="mt-0.5 text-xs text-stone-500">{member.phone}</p>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      member.role === 'admin'
                        ? 'bg-amber-50 text-amber-800'
                        : 'bg-blue-50 text-blue-700'
                    }`}
                  >
                    {member.role === 'admin' ? 'Admin' : 'Sale / Lễ tân'}
                  </span>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      member.isActive
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {member.isActive ? 'Đang hoạt động' : 'Đã khóa'}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleToggleRole(member.id)}
                      title="Đổi vai trò"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:border-palace-emerald hover:text-palace-emerald cursor-pointer"
                    >
                      <FiShield className="w-3.5 h-3.5" />
                      Đổi quyền
                    </button>
                    <button
                      type="button"
                      onClick={() => resetStaffPassword(member.id)}
                      title="Đặt lại mật khẩu mặc định"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:border-amber-500 hover:text-amber-700 cursor-pointer"
                    >
                      <FiKey className="w-3.5 h-3.5" />
                      MK
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleLock(member.id)}
                      title={member.isActive ? 'Khóa tài khoản' : 'Mở khóa tài khoản'}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border text-xs font-medium cursor-pointer ${
                        member.isActive
                          ? 'border-red-200 text-red-600 hover:bg-red-50'
                          : 'border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                      }`}
                    >
                      {member.isActive ? (
                        <>
                          <FiLock className="w-3.5 h-3.5" />
                          Khóa
                        </>
                      ) : (
                        <>
                          <FiUnlock className="w-3.5 h-3.5" />
                          Mở
                        </>
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <UserFormModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} />
    </div>
  )
}
