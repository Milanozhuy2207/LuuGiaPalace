import { useCallback, useEffect, useState, type ReactNode } from 'react'
import {
  MOCK_INQUIRIES,
  MOCK_ROOMS,
  REAL_DECOR_GALLERY,
  SAMPLE_MENU_PAGES,
  type DecorConcept,
  type MockInquiry,
  type RoomItem,
} from '../data/mockData'
import {
  AppStoreContext,
  type MenuPageItem,
  type NewInquiryInput,
  type StaffMember,
  type ToastItem,
} from './useAppStore'

// Dữ liệu tài khoản demo hoàn toàn giả lập — chỉ dùng khi bật VITE_ENABLE_DEMO_ADMIN=true
const INITIAL_STAFF: StaffMember[] = [
  {
    id: 'u-demo-1',
    fullName: 'Quản trị viên Demo',
    email: 'demo.admin@example.com',
    phone: '0900 000 001',
    role: 'admin',
    isActive: true,
    password: 'DemoOnly!ChangeMe',
  },
  {
    id: 'u-demo-2',
    fullName: 'Nhân viên Sale Demo 01',
    email: 'demo.sale1@example.com',
    phone: '0900 000 002',
    role: 'sale',
    isActive: true,
    password: 'DemoOnly!ChangeMe',
  },
  {
    id: 'u-demo-3',
    fullName: 'Nhân viên Sale Demo 02',
    email: 'demo.sale2@example.com',
    phone: '0900 000 003',
    role: 'sale',
    isActive: true,
    password: 'DemoOnly!ChangeMe',
  },
]

const STORAGE_KEYS = {
  inquiries: 'lgp_inquiries_v3',
  rooms: 'lgp_rooms_v7',
  staff: 'lgp_staff_v2',
  auth: 'lgp_auth_v2',
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function formatNowShort(): string {
  const now = new Date()
  const hh = String(now.getHours()).padStart(2, '0')
  const mm = String(now.getMinutes()).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  const mo = String(now.getMonth() + 1).padStart(2, '0')
  return `${hh}:${mm} · ${dd}/${mo}`
}

function slugifyVietnamese(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [rooms, setRooms] = useState<RoomItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.rooms, MOCK_ROOMS),
  )
  const [inquiries, setInquiries] = useState<MockInquiry[]>(() =>
    loadFromStorage(STORAGE_KEYS.inquiries, MOCK_INQUIRIES),
  )
  const [staff, setStaff] = useState<StaffMember[]>(() =>
    loadFromStorage(STORAGE_KEYS.staff, INITIAL_STAFF),
  )
  const [decorGallery, setDecorGallery] = useState<DecorConcept[]>(REAL_DECOR_GALLERY)
  const [menuPages, setMenuPages] = useState<MenuPageItem[]>(SAMPLE_MENU_PAGES)
  const [bookingNote, setBookingNote] = useState('')
  const [bookingRoomCode, setBookingRoomCode] = useState('HTL')
  const [bookingEventType, setBookingEventType] = useState('be-trai')
  const [authUser, setAuthUser] = useState<Omit<StaffMember, 'password'> | null>(() =>
    loadFromStorage(STORAGE_KEYS.auth, null),
  )
  const [toasts, setToasts] = useState<ToastItem[]>([])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.rooms, JSON.stringify(rooms))
    } catch {
      // Ignore storage quota errors
    }
  }, [rooms])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(inquiries))
    } catch {
      // Ignore storage quota errors
    }
  }, [inquiries])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.staff, JSON.stringify(staff))
    } catch {
      // Ignore storage quota errors
    }
  }, [staff])

  useEffect(() => {
    try {
      if (authUser) {
        localStorage.setItem(STORAGE_KEYS.auth, JSON.stringify(authUser))
      } else {
        localStorage.removeItem(STORAGE_KEYS.auth)
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [authUser])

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
        `Quan tâm mẫu ${concept.code} — ${concept.title} (${concept.listPrice} → ${concept.promoPriceLabel}) · Phù hợp ${concept.recommendedRooms}.`,
      )
      setBookingEventType(concept.categoryKey === 'girl' ? 'be-gai' : 'be-trai')
      pushToast(`Đã chọn mẫu "${concept.title}" vào form đặt tiệc!`, 'info')
    },
    [pushToast],
  )

  const prefillBooking = useCallback(
    (opts: { roomCode?: string; eventType?: string; note?: string }) => {
      if (opts.roomCode !== undefined) setBookingRoomCode(opts.roomCode)
      if (opts.eventType !== undefined) setBookingEventType(opts.eventType)
      if (opts.note !== undefined) setBookingNote(opts.note)
    },
    [],
  )

  const login = useCallback(
    (email: string, password: string): { ok: true } | { ok: false; error: string } => {
      const normalized = email.trim().toLowerCase()
      const found = staff.find((s) => s.email.toLowerCase() === normalized)
      if (!found || found.password !== password) {
        return { ok: false, error: 'Email hoặc mật khẩu không chính xác. Vui lòng thử lại.' }
      }
      if (!found.isActive) {
        return {
          ok: false,
          error: 'Tài khoản này đang bị tạm khóa. Vui lòng liên hệ Quản trị viên (Admin).',
        }
      }
      const { password: _hidden, ...safeUser } = found
      void _hidden
      setAuthUser(safeUser)
      pushToast(`Chào mừng ${safeUser.fullName} đăng nhập Lưu Gia Portal!`, 'success')
      return { ok: true }
    },
    [staff, pushToast],
  )

  const logout = useCallback(() => {
    setAuthUser(null)
    pushToast('Đã đăng xuất an toàn khỏi hệ thống nội bộ.', 'info')
  }, [pushToast])

  const addInquiry = useCallback(
    (input: NewInquiryInput): MockInquiry => {
      const nextNum = 1027 + inquiries.length
      const created: MockInquiry = {
        id: `LGP-${nextNum}`,
        customerName: input.customerName.trim(),
        phone: input.phone.trim(),
        eventType: input.eventType,
        guestCountLabel: input.guestCountLabel.trim() || 'Chưa rõ số bàn',
        roomCode: input.roomCode || 'HTL',
        roomFloorLabel: input.roomFloorLabel || 'Tầng 5',
        expectedDate: input.expectedDate,
        timeSlot: input.timeSlot,
        promoNote: input.promoNote,
        status: 'new',
        notes: [
          {
            time: formatNowShort(),
            author: input.source || 'Hệ thống',
            content:
              input.initialNote?.trim() ||
              'Khách để lại thông tin đặt lịch từ website Lưu Gia Palace.',
          },
        ],
      }
      setInquiries((prev) => [created, ...prev])
      return created
    },
    [inquiries.length],
  )

  const claimInquiry = useCallback(
    (id: string) => {
      const saleLabel = authUser
        ? `Sale ${authUser.fullName.split(' ').slice(-2).join(' ')}`
        : 'Sale Minh Anh'
      const authorName = authUser ? authUser.fullName : 'Minh Anh'
      setInquiries((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: 'contacting',
                assignedSale: saleLabel,
                notes: [
                  {
                    time: formatNowShort(),
                    author: authorName,
                    content: `Đã tiếp nhận tư vấn khách hàng ${item.customerName}.`,
                  },
                  ...item.notes,
                ],
              }
            : item,
        ),
      )
      pushToast('Đã nhận tư vấn khách hàng và chuyển sang trạng thái Đang tư vấn.', 'success')
    },
    [authUser, pushToast],
  )

  const updateInquiry = useCallback(
    (
      id: string,
      patch: { status?: MockInquiry['status']; assignedSale?: string; newNote?: string },
    ) => {
      const authorName = authUser ? authUser.fullName : 'Admin'
      setInquiries((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item
          const nextNotes = patch.newNote?.trim()
            ? [
                {
                  time: formatNowShort(),
                  author: authorName,
                  content: patch.newNote.trim(),
                },
                ...item.notes,
              ]
            : item.notes
          return {
            ...item,
            status: patch.status ?? item.status,
            assignedSale: patch.assignedSale ?? item.assignedSale,
            notes: nextNotes,
          }
        }),
      )
      pushToast('Đã lưu ghi chú và cập nhật trạng thái chăm sóc!', 'success')
    },
    [authUser, pushToast],
  )

  const saveRoom = useCallback(
    (input: Omit<RoomItem, 'id' | 'slug'> & { id?: string }) => {
      if (input.id) {
        setRooms((prev) =>
          prev.map((r) =>
            r.id === input.id
              ? {
                  ...r,
                  ...input,
                  slug: r.slug,
                }
              : r,
          ),
        )
        pushToast(`Đã cập nhật thông tin ${input.name}!`, 'success')
      } else {
        const newRoom: RoomItem = {
          ...input,
          id: `room-${Date.now()}`,
          slug: slugifyVietnamese(input.name) || `phong-${Date.now()}`,
        }
        setRooms((prev) => [...prev, newRoom])
        pushToast(`Đã thêm mới không gian ${newRoom.name}!`, 'success')
      }
    },
    [pushToast],
  )

  const deleteRoom = useCallback(
    (id: string) => {
      setRooms((prev) => prev.filter((r) => r.id !== id))
      pushToast('Đã xóa hạng phòng khỏi danh sách hiển thị.', 'info')
    },
    [pushToast],
  )

  const addUploadedMedia = useCallback(
    (target: 'decor' | 'menu' | 'room', files: { url: string; name: string }[]) => {
      if (files.length === 0) return
      if (target === 'decor') {
        const additions: DecorConcept[] = files.map((file, idx) => ({
          id: `decor-up-${Date.now()}-${idx}`,
          code: `DC-NEW-${idx + 1}`,
          title: `Concept Mới — ${file.name.replace(/\.[^.]+$/, '')}`,
          categoryKey: 'birthday',
          categoryLabel: 'Mẫu mới tải lên · Free từ bill 6tr',
          badgeText: 'Sinh nhật',
          tier: 'standard',
          listPrice: '3.000.000đ',
          promoPriceLabel: '0đ (bill ≥ 6tr)',
          subtitle: 'Ảnh trang trí thực tế vừa được cập nhật từ Lưu Gia Portal',
          image: file.url,
          recommendedRooms: 'VIP V3, V7, Hội trường nhỏ & lớn',
        }))
        setDecorGallery((prev) => [...additions, ...prev])
      } else if (target === 'menu') {
        setMenuPages((prev) => {
          const start = prev.length + 1
          const additions: MenuPageItem[] = files.map((file, idx) => ({
            pageNumber: start + idx,
            title: `Trang thực đơn mới (${file.name.replace(/\.[^.]+$/, '')})`,
            image: file.url,
          }))
          return [...prev, ...additions]
        })
      } else {
        setRooms((prev) =>
          prev.map((room, idx) =>
            idx === 0 ? { ...room, gallery: [files[0].url, ...room.gallery] } : room,
          ),
        )
      }
      pushToast(`Đã tải lên thành công ${files.length} ảnh mới!`, 'success')
    },
    [pushToast],
  )

  const createStaff = useCallback(
    (
      input: Omit<StaffMember, 'id' | 'isActive'>,
    ): { ok: true } | { ok: false; status: 409; error: string } => {
      const normalized = input.email.trim().toLowerCase()
      const exists = staff.some((s) => s.email.toLowerCase() === normalized)
      if (exists) {
        return {
          ok: false,
          status: 409,
          error: `Email "${input.email}" đã tồn tại trên hệ thống (HTTP 409 Conflict).`,
        }
      }
      const created: StaffMember = {
        ...input,
        id: `u-${Date.now()}`,
        email: normalized,
        isActive: true,
      }
      setStaff((prev) => [created, ...prev])
      pushToast(`Đã cấp tài khoản cho ${created.fullName}!`, 'success')
      return { ok: true }
    },
    [staff, pushToast],
  )

  const toggleStaffStatus = useCallback(
    (id: string) => {
      setStaff((prev) => prev.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s)))
      pushToast('Đã cập nhật trạng thái hoạt động của tài khoản.', 'info')
    },
    [pushToast],
  )

  const toggleStaffRole = useCallback(
    (id: string) => {
      setStaff((prev) =>
        prev.map((s) => (s.id === id ? { ...s, role: s.role === 'admin' ? 'sale' : 'admin' } : s)),
      )
      pushToast('Đã cập nhật vai trò phân quyền cho nhân viên.', 'info')
    },
    [pushToast],
  )

  const resetStaffPassword = useCallback(
    (id: string) => {
      const target = staff.find((s) => s.id === id)
      setStaff((prev) => prev.map((s) => (s.id === id ? { ...s, password: 'LuuGia@2026' } : s)))
      pushToast(
        `Đã đặt lại mật khẩu cho ${target?.fullName ?? 'nhân viên'} thành: LuuGia@2026`,
        'success',
      )
    },
    [staff, pushToast],
  )

  return (
    <AppStoreContext.Provider
      value={{
        rooms,
        inquiries,
        staff,
        decorGallery,
        menuPages,
        bookingNote,
        setBookingNote,
        bookingRoomCode,
        setBookingRoomCode,
        bookingEventType,
        setBookingEventType,
        selectDecorForBooking,
        prefillBooking,
        authUser,
        login,
        logout,
        addInquiry,
        claimInquiry,
        updateInquiry,
        saveRoom,
        deleteRoom,
        addUploadedMedia,
        createStaff,
        toggleStaffStatus,
        toggleStaffRole,
        resetStaffPassword,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </AppStoreContext.Provider>
  )
}
