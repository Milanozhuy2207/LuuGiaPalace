import { useState } from 'react'
import { FiEdit2, FiLayers, FiPlus, FiTrash2, FiUploadCloud, FiUsers } from 'react-icons/fi'
import MediaUploadModal from '../../components/admin/MediaUploadModal'
import RoomFormModal from '../../components/admin/RoomFormModal'
import { useAppStore } from '../../context/useAppStore'
import type { RoomItem } from '../../data/mockData'

export default function RoomsManagePage() {
  const { rooms, deleteRoom } = useAppStore()
  const [editingRoom, setEditingRoom] = useState<RoomItem | null>(null)
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)

  const handleOpenCreate = () => {
    setEditingRoom(null)
    setIsRoomModalOpen(true)
  }

  const handleOpenEdit = (room: RoomItem) => {
    setEditingRoom(room)
    setIsRoomModalOpen(true)
  }

  const handleDelete = (room: RoomItem) => {
    if (window.confirm(`Bạn có chắc muốn xóa không gian "${room.name}" khỏi hệ thống?`)) {
      deleteRoom(room.id)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-palace-green leading-snug">
            Quản Lý {rooms.length} Hạng Phòng &amp; Hội Trường
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-stone-500">
            Tầng 1 &amp; Tầng 5 – 7 · Cập nhật thông tin sức chứa, tiện ích và bộ ảnh hiển thị công
            khai
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-stone-200 text-stone-700 text-xs sm:text-sm font-medium hover:border-palace-emerald cursor-pointer whitespace-nowrap"
          >
            <FiUploadCloud className="w-4 h-4 text-palace-emerald shrink-0" />
            <span>Upload ảnh Decor / Menu</span>
          </button>
          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-palace-green text-white text-xs sm:text-sm font-medium hover:bg-palace-emerald cursor-pointer whitespace-nowrap"
          >
            <FiPlus className="w-4 h-4 shrink-0" />
            <span>Thêm hạng phòng</span>
          </button>
        </div>
      </div>

      {/* MOBILE CARD VIEW (< md) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 md:hidden">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="rounded-2xl bg-white p-4 border border-stone-200/80 shadow-xs space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-palace-emerald">{room.code}</span>
                <h3 className="text-sm font-semibold text-stone-900">{room.name}</h3>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap ${
                  room.category === 'vip'
                    ? 'bg-amber-50 text-amber-800'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                {room.category === 'vip' ? 'Phòng VIP' : 'Hội trường'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-600">
              <span className="inline-flex items-center gap-1">
                <FiLayers className="w-3.5 h-3.5 text-palace-emerald" />
                Tầng {room.floor}
              </span>
              <span className="inline-flex items-center gap-1">
                <FiUsers className="w-3.5 h-3.5 text-palace-emerald" />
                {room.capacityLabel}
              </span>
            </div>

            <div className="pt-2 border-t border-stone-100 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => handleOpenEdit(room)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:border-palace-emerald hover:text-palace-emerald cursor-pointer"
              >
                <FiEdit2 className="w-3.5 h-3.5" />
                Chỉnh sửa
              </button>
              <button
                type="button"
                onClick={() => handleDelete(room)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <FiTrash2 className="w-3.5 h-3.5" />
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP TABLE VIEW (md+) */}
      <div className="hidden md:block rounded-2xl bg-white border border-stone-200/80 shadow-xs overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-stone-200 bg-editorial-cream/60 text-xs uppercase tracking-wider text-stone-500">
              <th className="py-3.5 px-5 whitespace-nowrap">Mã</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Tên không gian</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Vị trí tầng</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Phân hạng</th>
              <th className="py-3.5 px-5 whitespace-nowrap">Sức chứa</th>
              <th className="py-3.5 px-5 text-right whitespace-nowrap">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {rooms.map((room) => (
              <tr key={room.id} className="hover:bg-stone-50/80">
                <td className="py-3.5 px-5 font-semibold text-palace-green whitespace-nowrap">
                  {room.code}
                </td>
                <td className="py-3.5 px-5 font-medium text-stone-900">{room.name}</td>
                <td className="py-3.5 px-5 text-stone-600 whitespace-nowrap">Tầng {room.floor}</td>
                <td className="py-3.5 px-5 whitespace-nowrap">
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
                <td className="py-3.5 px-5 text-stone-700 whitespace-nowrap">
                  {room.capacityLabel}
                </td>
                <td className="py-3.5 px-5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(room)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-200 text-xs font-medium text-stone-700 hover:border-palace-emerald hover:text-palace-emerald cursor-pointer"
                    >
                      <FiEdit2 className="w-3.5 h-3.5" />
                      Chỉnh sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(room)}
                      title="Xóa hạng phòng"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isRoomModalOpen && (
        <RoomFormModal
          key={editingRoom?.id ?? 'create-room'}
          isOpen={isRoomModalOpen}
          initialRoom={editingRoom}
          onClose={() => setIsRoomModalOpen(false)}
        />
      )}
      <MediaUploadModal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} />
    </div>
  )
}
