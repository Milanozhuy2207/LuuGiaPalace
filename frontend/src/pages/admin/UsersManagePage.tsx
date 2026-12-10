import { FiUserPlus } from 'react-icons/fi'

const MOCK_STAFF = [
  {
    id: 'u-1',
    fullName: 'Nguyễn Minh Anh',
    email: 'admin@luugiapalace.vn',
    phone: '038 983 9719',
    role: 'admin',
    isActive: true,
  },
  {
    id: 'u-2',
    fullName: 'Trần Tuấn Kiệt',
    email: 'kiet.sale@luugiapalace.vn',
    phone: '079 628 8729',
    role: 'sale',
    isActive: true,
  },
  {
    id: 'u-3',
    fullName: 'Phạm Thu Hương',
    email: 'huong.sale@luugiapalace.vn',
    phone: '0904 118 229',
    role: 'sale',
    isActive: true,
  },
]

export default function UsersManagePage() {
  // TODO [LOGIC - FEN]:
  // 1. Chỉ cho phép role === 'admin' truy cập trang này qua <ProtectedRoute allowedRoles={['admin']} />
  // 2. Gọi API POST /api/users tạo tài khoản nhân viên Sale (mật khẩu băm bcrypt ở Backend, bắt lỗi 409 trùng email)
  // 3. Khóa / mở khóa tài khoản nhân viên (PATCH /api/users/:id/status)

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
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-palace-green text-white text-xs sm:text-sm font-medium hover:bg-palace-emerald cursor-pointer shrink-0"
        >
          <FiUserPlus className="w-4 h-4" />
          Tạo tài khoản nhân viên
        </button>
      </div>

      <div className="rounded-2xl bg-white border border-stone-200/80 shadow-xs overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-stone-200 bg-editorial-cream/60 text-xs uppercase tracking-wider text-stone-500">
              <th className="py-3.5 px-5">Họ và tên</th>
              <th className="py-3.5 px-5">Email đăng nhập</th>
              <th className="py-3.5 px-5">Số điện thoại</th>
              <th className="py-3.5 px-5">Vai trò (Role)</th>
              <th className="py-3.5 px-5">Trạng thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {MOCK_STAFF.map((staff) => (
              <tr key={staff.id} className="hover:bg-stone-50/80">
                <td className="py-3.5 px-5 font-semibold text-stone-900">{staff.fullName}</td>
                <td className="py-3.5 px-5 text-stone-600">{staff.email}</td>
                <td className="py-3.5 px-5 text-stone-600">{staff.phone}</td>
                <td className="py-3.5 px-5">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      staff.role === 'admin'
                        ? 'bg-amber-50 text-amber-800'
                        : 'bg-blue-50 text-blue-700'
                    }`}
                  >
                    {staff.role === 'admin' ? 'Quản trị viên (Admin)' : 'Sale Tư vấn / Lễ tân'}
                  </span>
                </td>
                <td className="py-3.5 px-5">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">
                    {staff.isActive ? 'Đang hoạt động' : 'Đã khóa'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
