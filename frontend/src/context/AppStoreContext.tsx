import { useCallback, useEffect, useState, type ReactNode } from 'react'
import {
  MOCK_ROOMS,
  REAL_DECOR_GALLERY,
  type DecorConcept,
  type RoomItem,
} from '../data/mockData'
import { trackSelectDecorConcept } from '../utils/analytics'
import {
  AppStoreContext,
  type NewInquiryInput,
  type ToastItem,
} from './useAppStore'

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [rooms] = useState<RoomItem[]>(MOCK_ROOMS)
  const [decorGallery] = useState<DecorConcept[]>(REAL_DECOR_GALLERY)
  const [bookingNote, setBookingNote] = useState('')
  const [bookingRoomCode, setBookingRoomCode] = useState('HTL')
  const [bookingEventType, setBookingEventType] = useState('be-trai')
  const [toasts, setToasts] = useState<ToastItem[]>([])

  // Dọn sạch các khóa localStorage demo cũ (nếu có) để không lưu dữ liệu cá nhân trên trình duyệt khách
  useEffect(() => {
    try {
      const legacyKeys = [
        'lgp_inquiries_v1',
        'lgp_inquiries_v2',
        'lgp_inquiries_v3',
        'lgp_staff_v1',
        'lgp_staff_v2',
        'lgp_auth_v1',
        'lgp_auth_v2',
      ]
      for (const k of legacyKeys) {
        localStorage.removeItem(k)
      }
    } catch {
      // Ignore storage access errors
    }
  }, [])

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const pushToast = useCallback((message: string, type: ToastItem['type'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev.slice(-3), { id, type, message }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3800)
  }, [])

  const selectDecorForBooking = useCallback(
    (concept: DecorConcept) => {
      setBookingNote(
        `Quan tâm mẫu ${concept.code} — ${concept.title} (${concept.promoPriceLabel}) · Phù hợp ${concept.recommendedRooms}.`,
      )
      setBookingEventType(concept.categoryKey === 'girl' ? 'be-gai' : 'be-trai')
      trackSelectDecorConcept(concept.code, concept.title, bookingRoomCode)
      pushToast(`Đã chọn mẫu "${concept.title}" vào form đặt tiệc!`, 'info')
    },
    [bookingRoomCode, pushToast],
  )

  const prefillBooking = useCallback(
    (opts: { roomCode?: string; eventType?: string; note?: string }) => {
      if (opts.roomCode !== undefined) setBookingRoomCode(opts.roomCode)
      if (opts.eventType !== undefined) setBookingEventType(opts.eventType)
      if (opts.note !== undefined) setBookingNote(opts.note)
    },
    [],
  )

  // Không lưu thông tin cá nhân khách hàng vào localStorage trình duyệt công cộng (đã gửi thẳng về Google Sheet)
  const addInquiry = useCallback((_input: NewInquiryInput) => {
    void _input
  }, [])

  return (
    <AppStoreContext.Provider
      value={{
        rooms,
        decorGallery,
        bookingNote,
        setBookingNote,
        bookingRoomCode,
        setBookingRoomCode,
        bookingEventType,
        setBookingEventType,
        selectDecorForBooking,
        prefillBooking,
        addInquiry,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </AppStoreContext.Provider>
  )
}
