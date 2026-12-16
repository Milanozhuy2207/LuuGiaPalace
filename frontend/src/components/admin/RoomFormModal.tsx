import { useState, type FormEvent } from 'react'
import { FiAlertCircle, FiChevronDown, FiGrid, FiX } from 'react-icons/fi'
import { useAppStore } from '../../context/useAppStore'
import type { RoomCategory, RoomFloor, RoomItem } from '../../data/mockData'

interface RoomFormModalProps {
  isOpen: boolean
  initialRoom?: RoomItem | null
  onClose: () => void
}

export default function RoomFormModal({ isOpen, initialRoom, onClose }: RoomFormModalProps) {
  const { saveRoom } = useAppStore()
  const [code, setCode] = useState(initialRoom?.code ?? '')
  const [name, setName] = useState(initialRoom?.name ?? '')
  const [floor, setFloor] = useState<RoomFloor>(initialRoom?.floor ?? 5)
  const [category, setCategory] = useState<RoomCategory>(initialRoom?.category ?? 'hall')
  const [capacityLabel, setCapacityLabel] = useState(initialRoom?.capacityLabel ?? '20 – 50 khách')
  const [tagline] = useState(initialRoom?.tagline ?? '')
  const [description, setDescription] = useState(initialRoom?.description ?? '')
  const [highlightPerk, setHighlightPerk] = useState(
    initialRoom?.highlightPerk ?? 'Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT)',
  )
  const [amenitiesText, setAmenitiesText] = useState(
    initialRoom?.amenities.join(', ') ?? 'Âm thanh riêng, Điều hòa mát sâu, Góc dựng Backdrop',
  )
  const [error, setError] = useState('')

  if (!isOpen) return null

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!code.trim() || !name.trim() || !capacityLabel.trim()) {
      setError('Vui lòng nhập đầy đủ Mã phòng, Tên không gian và Sức chứa.')
      return
    }
    const amenities = amenitiesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    saveRoom({
      id: initialRoom?.id,
      code: code.trim().toUpperCase(),
      name: name.trim(),
      floor,
      category,
      minCapacity: initialRoom?.minCapacity ?? (category === 'vip' ? 6 : 20),
      maxCapacity: initialRoom?.maxCapacity ?? (category === 'vip' ? 20 : 120),
      capacityLabel: capacityLabel.trim(),
      tagline: tagline.trim() || `Không gian sang trọng tại Tầng ${floor} Lưu Gia Palace`,
      description:
        description.trim() ||
        `Không gian ${name.trim()} tại Tầng ${floor}, phù hợp cho tiệc sinh nhật, thôi nôi và sự kiện.`,
      amenities: amenities.length > 0 ? amenities : ['Phục vụ riêng', 'Điều hòa riêng'],
      highlightPerk: highlightPerk.trim() || 'Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT)',
      coverImage: initialRoom?.coverImage ?? '/assets/spaces/vip-room-1.webp',
      gallery: initialRoom?.gallery ?? ['/assets/spaces/vip-room-2.webp', '/assets/spaces/vip-room-4.webp'],
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-palace-dark/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-palace-gold/40 overflow-hidden">
        <div className="px-6 py-4 bg-editorial-cream border-b border-stone-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-palace-green text-palace-gold flex items-center justify-center">
              <FiGrid className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-semibold text-palace-green">
                {initialRoom ? `Chỉnh sửa ${initialRoom.name}` : 'Thêm hạng phòng / Hội trường mới'}
              </h3>
              <p className="text-xs text-stone-500">
                Cập nhật mã phòng, vị trí tầng (1, 5, 6, 7), sức chứa và tiện ích hiển thị công khai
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

        <form className="p-6 space-y-4 overflow-y-auto" onSubmit={handleSubmit}>
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <FiAlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Mã phòng *</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="VD: V8 hoặc HTL 3"
                className="w-full h-10 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
            <div className="sm:col-span-2 space-y-1">
              <label className="text-xs font-medium text-stone-700">Tên không gian *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="VD: Phòng VIP Hoàng Gia V8"
                className="w-full h-10 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Vị trí tầng *</label>
              <div className="relative">
                <select
                  value={floor}
                  onChange={(e) => setFloor(Number(e.target.value) as RoomFloor)}
                  className="w-full h-10 pl-3.5 pr-9 rounded-lg bg-white border border-stone-200 text-sm appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                >
                  <option value={1}>Tầng 1 (Khu VIP 1)</option>
                  <option value={5}>Tầng 5 (Hội trường 1)</option>
                  <option value={6}>Tầng 6 (Khu VIP 2)</option>
                  <option value={7}>Tầng 7 (Hội trường 2)</option>
                </select>
                <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Phân hạng *</label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as RoomCategory)}
                  className="w-full h-10 pl-3.5 pr-9 rounded-lg bg-white border border-stone-200 text-sm appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                >
                  <option value="vip">Phòng VIP riêng tư</option>
                  <option value="hall">Hội trường sự kiện</option>
                </select>
                <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Nhãn sức chứa *</label>
              <input
                type="text"
                value={capacityLabel}
                onChange={(e) => setCapacityLabel(e.target.value)}
                placeholder="VD: 12 – 20 người"
                className="w-full h-10 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-700">
              Tiện ích (phân cách bằng dấu phẩy)
            </label>
            <input
              type="text"
              value={amenitiesText}
              onChange={(e) => setAmenitiesText(e.target.value)}
              className="w-full h-10 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-700">Ưu đãi nổi bật</label>
            <input
              type="text"
              value={highlightPerk}
              onChange={(e) => setHighlightPerk(e.target.value)}
              className="w-full h-10 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-700">Mô tả chi tiết</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Nhập mô tả chi tiết về không gian, âm thanh, màn hình LED, góc dựng Backdrop..."
              className="w-full p-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-stone-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-stone-200 text-stone-600 text-xs sm:text-sm font-medium hover:bg-stone-50 cursor-pointer"
            >
              Đóng
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-palace-green hover:bg-palace-emerald text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              {initialRoom ? 'Cập nhật hạng phòng' : 'Tạo hạng phòng'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
