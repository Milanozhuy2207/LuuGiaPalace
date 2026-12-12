import { useState, type FormEvent } from 'react'
import { FiAlertCircle, FiChevronDown, FiPhoneIncoming, FiX } from 'react-icons/fi'
import { useAppStore } from '../../context/useAppStore'
import { TIME_SLOTS } from '../../data/mockData'

interface HotlineLeadModalProps {
  isOpen: boolean
  onClose: () => void
  onCreated?: (id: string) => void
}

function formatIsoToVn(isoDate: string): string {
  const [y, m, d] = isoDate.split('-')
  if (!y || !m || !d) return isoDate
  return `${d}/${m}/${y}`
}

export default function HotlineLeadModal({ isOpen, onClose, onCreated }: HotlineLeadModalProps) {
  const { rooms, addInquiry, pushToast, authUser } = useAppStore()
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [eventType, setEventType] = useState('Tiệc thôi nôi / Sinh nhật bé')
  const [guestCountLabel, setGuestCountLabel] = useState('60 khách (~6 bàn)')
  const [roomCode, setRoomCode] = useState('HTL')
  const [dateIso, setDateIso] = useState('2026-12-20')
  const [timeSlot, setTimeSlot] = useState('18:00')
  const [initialNote, setInitialNote] = useState('')
  const [error, setError] = useState('')

  if (!isOpen) return null

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!customerName.trim() || !phone.trim()) {
      setError('Vui lòng nhập đầy đủ họ tên và số điện thoại khách hàng.')
      return
    }
    const pickedRoom = rooms.find((r) => r.code === roomCode)
    const created = addInquiry({
      customerName,
      phone,
      eventType,
      guestCountLabel,
      roomCode,
      roomFloorLabel: pickedRoom ? `Tầng ${pickedRoom.floor}` : 'Tầng 5',
      expectedDate: formatIsoToVn(dateIso),
      timeSlot,
      promoNote: 'Nhập trực tiếp qua Hotline / Walk-in',
      initialNote: initialNote.trim() || 'Khách gọi Hotline yêu cầu kiểm tra phòng trống.',
      source: authUser?.fullName ?? 'Lễ tân Hotline',
    })
    pushToast(`Đã thêm khách Hotline ${created.customerName} (#${created.id})!`, 'success')
    setCustomerName('')
    setPhone('')
    setInitialNote('')
    onCreated?.(created.id)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-palace-dark/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-palace-gold/40 overflow-hidden">
        <div className="px-6 py-4 bg-editorial-cream border-b border-stone-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-palace-green text-palace-gold flex items-center justify-center">
              <FiPhoneIncoming className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-semibold text-palace-green">
                Nhập khách gọi Hotline / Walk-in
              </h3>
              <p className="text-xs text-stone-500">
                Ghi nhận nhanh yêu cầu đặt tiệc trực tiếp vào danh sách chăm sóc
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
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <FiAlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Họ và tên khách *</label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="VD: Chị Trần Lan Hương"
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
              <label className="text-xs font-medium text-stone-700">Loại tiệc / Sự kiện</label>
              <div className="relative">
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full h-10 pl-3.5 pr-9 rounded-lg bg-white border border-stone-200 text-sm appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                >
                  <option>Tiệc thôi nôi / Sinh nhật bé</option>
                  <option>Sinh nhật / Họp mặt gia đình</option>
                  <option>Tiếp khách Phòng VIP</option>
                  <option>Hội nghị / Gala công ty</option>
                </select>
                <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Quy mô khách / Số bàn</label>
              <input
                type="text"
                value={guestCountLabel}
                onChange={(e) => setGuestCountLabel(e.target.value)}
                placeholder="VD: 70 khách (~7 bàn)"
                className="w-full h-10 px-3.5 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Phòng quan tâm</label>
              <div className="relative">
                <select
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value)}
                  className="w-full h-10 pl-3 pr-8 rounded-lg bg-white border border-stone-200 text-xs sm:text-sm appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                >
                  {rooms.map((r) => (
                    <option key={r.id} value={r.code}>
                      {r.code} (Tầng {r.floor})
                    </option>
                  ))}
                </select>
                <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Ngày dự kiến</label>
              <input
                type="date"
                value={dateIso}
                onChange={(e) => setDateIso(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-stone-200 text-xs sm:text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-stone-700">Khung giờ</label>
              <div className="relative">
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full h-10 pl-3 pr-8 rounded-lg bg-white border border-stone-200 text-xs sm:text-sm appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-700">Ghi chú ban đầu từ cuộc gọi</label>
            <textarea
              rows={3}
              value={initialNote}
              onChange={(e) => setInitialNote(e.target.value)}
              placeholder="Khách muốn xem sảnh chiều mai, cần gửi mẫu Decor màu xanh..."
              className="w-full p-3 rounded-lg border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-stone-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-stone-200 text-stone-600 text-xs sm:text-sm font-medium hover:bg-stone-50 cursor-pointer"
            >
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-palace-green hover:bg-palace-emerald text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Lưu khách vào hệ thống
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
