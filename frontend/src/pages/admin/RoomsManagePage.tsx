import { FiEdit2, FiPlus, FiUploadCloud } from 'react-icons/fi'
import { MOCK_ROOMS } from '../../data/mockData'

export default function RoomsManagePage() {
  // TODO [LOGIC - FEN]:
  // 1. Kết nối API CRUD Hạng phòng (GET/POST/PUT/DELETE /api/rooms) — chỉ cho phép role 'admin'
  // 2. Tích hợp upload ảnh phòng & ảnh mẫu Decor lên Cloudinary ở Giai đoạn 4

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-palace-green">
            Quản Lý 10 Hạng Phòng &amp; Hội Trường (Tầng 1 &amp; Tầng 5 – 7)
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-stone-500">
            Cập nhật thông tin sức chứa, tiện ích và tải bộ ảnh thực tế lên Cloudinary
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-stone-200 text-stone-700 text-xs sm:text-sm font-medium hover:border-palace-emerald cursor-pointer"
          >
            <FiUploadCloud className="w-4 h-4 text-palace-emerald" />
            Upload ảnh Decor / Menu
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-palace-green text-white text-xs sm:text-sm font-medium hover:bg-palace-emerald cursor-pointer"
          >
            <FiPlus className="w-4 h-4" />
            Thêm hạng phòng
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-stone-200/80 shadow-xs overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-stone-200 bg-editorial-cream/60 text-xs uppercase tracking-wider text-stone-500">
              <th className="py-3.5 px-5">Mã</th>
              <th className="py-3.5 px-5">Tên không gian</th>
              <th className="py-3.5 px-5">Vị trí tầng</th>
              <th className="py-3.5 px-5">Phân hạng</th>
              <th className="py-3.5 px-5">Sức chứa</th>
              <th className="py-3.5 px-5 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {MOCK_ROOMS.map((room) => (
              <tr key={room.id} className="hover:bg-stone-50/80">
                <td className="py-3.5 px-5 font-semibold text-palace-green">{room.code}</td>
                <td className="py-3.5 px-5 font-medium text-stone-900">{room.name}</td>
                <td className="py-3.5 px-5 text-stone-600">Tầng {room.floor}</td>
                <td className="py-3.5 px-5">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      room.category === 'vip'
                        ? 'bg-amber-50 text-amber-800'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {room.category === 'vip' ? 'Phòng VIP' : 'Hội trường'}
                  </span>
                </td>
                <td className="py-3.5 px-5 text-stone-700">{room.capacityLabel}</td>
                <td className="py-3.5 px-5 text-right">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:border-palace-emerald hover:text-palace-emerald cursor-pointer"
                  >
                    <FiEdit2 className="w-3.5 h-3.5" />
                    Chỉnh sửa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
