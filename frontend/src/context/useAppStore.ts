import { createContext, useContext } from 'react'
import type { DecorConcept, MockInquiry, RoomItem } from '../data/mockData'

export type StaffRole = 'admin' | 'sale'

export interface StaffMember {
  id: string
  fullName: string
  email: string
  phone: string
  role: StaffRole
  isActive: boolean
  password: string
}

export interface MenuPageItem {
  pageNumber: number
  title: string
  image: string
}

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
  inquiries: MockInquiry[]
  staff: StaffMember[]
  decorGallery: DecorConcept[]
  menuPages: MenuPageItem[]
  bookingNote: string
  setBookingNote: (value: string) => void
  bookingRoomCode: string
  setBookingRoomCode: (code: string) => void
  bookingEventType: string
  setBookingEventType: (eventType: string) => void
  selectDecorForBooking: (concept: DecorConcept) => void
  prefillBooking: (opts: { roomCode?: string; eventType?: string; note?: string }) => void
  authUser: Omit<StaffMember, 'password'> | null
  login: (email: string, password: string) => { ok: true } | { ok: false; error: string }
  logout: () => void
  addInquiry: (input: NewInquiryInput) => MockInquiry
  claimInquiry: (id: string) => void
  updateInquiry: (
    id: string,
    patch: { status?: MockInquiry['status']; assignedSale?: string; newNote?: string },
  ) => void
  saveRoom: (room: Omit<RoomItem, 'id' | 'slug'> & { id?: string }) => void
  deleteRoom: (id: string) => void
  addUploadedMedia: (
    target: 'decor' | 'menu' | 'room',
    files: { url: string; name: string }[],
  ) => void
  createStaff: (
    input: Omit<StaffMember, 'id' | 'isActive'>,
  ) => { ok: true } | { ok: false; status: 409; error: string }
  toggleStaffStatus: (id: string) => void
  toggleStaffRole: (id: string) => void
  resetStaffPassword: (id: string) => void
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
