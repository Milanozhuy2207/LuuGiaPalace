import { createContext, useContext } from 'react'
import type { DecorConcept, RoomItem } from '../data/mockData'

export interface ToastItem {
  id: string
  type: 'success' | 'info' | 'error'
  message: string
}

export interface NewInquiryInput {
  customerName: string
  phone: string
  eventType: string
  guestCountLabel: string
  roomCode: string
  roomFloorLabel: string
  expectedDate: string
  timeSlot: string
  promoNote: string
  initialNote?: string
  source?: string
}

export interface AppStoreValue {
  rooms: RoomItem[]
  decorGallery: DecorConcept[]
  bookingNote: string
  setBookingNote: (value: string) => void
  bookingRoomCode: string
  setBookingRoomCode: (code: string) => void
  bookingEventType: string
  setBookingEventType: (eventType: string) => void
  selectDecorForBooking: (concept: DecorConcept) => void
  prefillBooking: (opts: { roomCode?: string; eventType?: string; note?: string }) => void
  addInquiry: (input: NewInquiryInput) => void
  toasts: ToastItem[]
  pushToast: (message: string, type?: ToastItem['type']) => void
  dismissToast: (id: string) => void
}

export const AppStoreContext = createContext<AppStoreValue | null>(null)

export function useAppStore() {
  const ctx = useContext(AppStoreContext)
  if (!ctx) throw new Error('useAppStore must be used inside AppStoreProvider')
  return ctx
}
