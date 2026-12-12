import { useMemo, useState } from 'react'
import {
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiGift,
  FiPlus,
  FiSearch,
} from 'react-icons/fi'
import HotlineLeadModal from '../../components/admin/HotlineLeadModal'
import { useAppStore } from '../../context/useAppStore'
import type { MockInquiry } from '../../data/mockData'

const STATUS_BADGE: Record<MockInquiry['status'], { label: string; className: string }> = {
  new: { label: 'Mới chờ nhận', className: 'bg-blue-50 text-blue-700' },
  contacting: { label: 'Đang tư vấn', className: 'bg-amber-50 text-amber-800' },
  won: { label: 'Đã chốt / Đặt cọc', className: 'bg-emerald-50 text-emerald-700' },
  cancelled: { label: 'Đã hủy', className: 'bg-red-50 text-red-700' },
}

type FilterTab = 'all' | 'new' | 'mine' | 'contacting' | 'won'

const PAGE_SIZE = 5

export default function InquiriesPage() {
  const { inquiries, rooms, staff, authUser, claimInquiry, updateInquiry } = useAppStore()
  const [activeTab, setActiveTab] = useState<FilterTab>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedLeadId, setSelectedLeadId] = useState<string>(inquiries[0]?.id ?? '')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  const myShortName = authUser ? authUser.fullName.split(' ').slice(-2).join(' ') : 'Minh Anh'
  const isAdmin = authUser?.role === 'admin'

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return inquiries.filter((lead) => {
      if (activeTab === 'new' && lead.status !== 'new') return false
      if (activeTab === 'contacting' && lead.status !== 'contacting') return false
      if (activeTab === 'won' && lead.status !== 'won') return false
      if (
        activeTab === 'mine' &&
        !(lead.assignedSale ?? '').toLowerCase().includes(myShortName.toLowerCase())
      ) {
        return false
      }
      if (!q) return true
      return (
        lead.customerName.toLowerCase().includes(q) ||
        lead.phone.replace(/\s/g, '').includes(q.replace(/\s/g, '')) ||
        lead.roomCode.toLowerCase().includes(q) ||
        lead.eventType.toLowerCase().includes(q)
      )
    })
  }, [inquiries, activeTab, searchQuery, myShortName])

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedLeads = filteredLeads.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const selectedLead =
    inquiries.find((i) => i.id === selectedLeadId) ?? filteredLeads[0] ?? inquiries[0] ?? null

  const newCount = inquiries.filter((i) => i.status === 'new').length
  const contactingCount = inquiries.filter((i) => i.status === 'contacting').length
  const wonCount = inquiries.filter((i) => i.status === 'won').length
  const mineCount = inquiries.filter((i) =>
    (i.assignedSale ?? '').toLowerCase().includes(myShortName.toLowerCase()),
  ).length
  const conversionRate =
    inquiries.length > 0 ? Math.round((wonCount / inquiries.length) * 100) : 0

  const kpis = [
    {
      label: 'Khách mới chờ nhận',
      value: String(newCount).padStart(2, '0'),
      note: newCount > 0 ? 'Cần Sale nhận tư vấn trong 5 phút' : 'Đã tiếp nhận đủ toàn bộ khách mới',
    },
    {
      label: 'Đang tư vấn báo giá',
      value: String(contactingCount).padStart(2, '0'),
      note: 'Đang gửi mẫu Decor & lịch khảo sát',
    },
    {
      label: 'Đã chốt / Đặt cọc',
      value: String(wonCount).padStart(2, '0'),
      note: `Tỷ lệ chốt hiện tại ${conversionRate}%`,
    },
    {
      label: 'Hạng phòng hiển thị',
      value: `${rooms.length} / ${rooms.length}`,
      note: 'Tầng 1 & Tầng 5 – 7 hoạt động đủ',
    },
  ]

  const filterTabs: { id: FilterTab; label: string }[] = [
    { id: 'all', label: `Tất cả (${inquiries.length})` },
    { id: 'new', label: `Mới chờ nhận (${newCount})` },
    { id: 'mine', label: `Khách của tôi (${mineCount})` },
    { id: 'contacting', label: `Đang tư vấn (${contactingCount})` },
    { id: 'won', label: `Đã chốt / Cọc (${wonCount})` },
  ]

  const saleOptions = staff.map((s) => `Sale ${s.fullName.split(' ').slice(-2).join(' ')}`)

  return (
    <div className="space-y-6">
      {/* Header trang */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-palace-green">
            Quản Lý Khách Để Lại Thông Tin (Lead Đặt Phòng &amp; Tiệc)
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-stone-500">
            Sale tự bấm &apos;Nhận tư vấn&apos; hoặc Admin chỉ định người phụ trách · Lưu lịch sử
            ghi chú chăm sóc
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-palace-green hover:bg-palace-emerald text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer shrink-0 whitespace-nowrap shadow-xs"
        >
          <FiPlus className="w-4 h-4 shrink-0" />
          <span>Nhập khách gọi Hotline</span>
        </button>
      </div>

      {/* 4 thẻ KPI tổng quan động */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-white p-5 border border-stone-200/80 shadow-xs space-y-1.5"
          >
            <p className="text-xs text-stone-500">{kpi.label}</p>
            <p className="font-serif text-3xl font-bold text-palace-green">{kpi.value}</p>
            <p className="text-xs font-medium text-amber-700">{kpi.note}</p>
          </div>
        ))}
      </div>

      {/* Thanh lọc & Tìm kiếm */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id)
                  setCurrentPage(1)
                }}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-palace-green text-palace-gold shadow-xs'
                    : 'bg-white text-stone-600 border border-stone-200 hover:border-palace-emerald'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="relative w-full md:w-80">
          <FiSearch className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setCurrentPage(1)
            }}
            placeholder="Tìm theo SĐT, tên khách hoặc mã phòng..."
            className="w-full h-10 pl-10 pr-4 rounded-lg bg-white border border-stone-200 text-xs sm:text-sm focus:outline-none focus:border-palace-emerald"
          />
        </div>
      </div>

      {/* Bố cục đôi: Danh sách Lead (7 cột) + Panel chi tiết chăm sóc (5 cột) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 rounded-2xl bg-white p-5 sm:p-6 border border-stone-200/80 shadow-xs space-y-4">
          <h2 className="font-semibold text-base text-palace-green">
            Danh Sách Yêu Cầu Tư Vấn ({filteredLeads.length})
          </h2>

          {paginatedLeads.length === 0 ? (
            <div className="py-12 text-center rounded-xl bg-editorial-cream/50 border border-dashed border-stone-200 space-y-2">
              <p className="text-sm font-semibold text-stone-700">
                Không có yêu cầu nào khớp bộ lọc hiện tại
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('all')
                  setSearchQuery('')
                }}
                className="text-xs font-semibold text-palace-emerald hover:underline cursor-pointer"
              >
                Xóa bộ lọc để xem toàn bộ danh sách
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {paginatedLeads.map((lead) => {
                const badge = STATUS_BADGE[lead.status]
                const isSelected = selectedLead?.id === lead.id
                return (
                  <div
                    key={lead.id}
                    onClick={() => setSelectedLeadId(lead.id)}
                    className={`p-4 rounded-xl border transition-all space-y-2.5 cursor-pointer ${
                      isSelected
                        ? 'bg-amber-50/70 border-palace-gold shadow-xs'
                        : 'bg-editorial-cream/40 border-stone-200/70 hover:border-palace-emerald/50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
                        <span className="text-[11px] font-bold text-palace-emerald">
                          #{lead.id}
                        </span>
                        <p className="text-sm font-semibold text-stone-900">{lead.customerName}</p>
                        <p className="text-xs font-medium text-stone-500 whitespace-nowrap">
                          {lead.phone}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                        {lead.status === 'new' ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              claimInquiry(lead.id)
                              setSelectedLeadId(lead.id)
                            }}
                            className="px-3 py-1 rounded-lg border border-palace-emerald text-palace-emerald hover:bg-palace-emerald hover:text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Nhận tư vấn
                          </button>
                        ) : (
                          <span className="text-xs text-stone-500 whitespace-nowrap">
                            {lead.assignedSale}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-stone-200/60 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-medium text-stone-700">{lead.eventType}</span>
                        <span className="text-amber-800 inline-flex items-center gap-1 font-medium">
                          <FiGift className="w-3.5 h-3.5 shrink-0" />
                          <span>{lead.guestCountLabel}</span>
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-stone-500 whitespace-nowrap">
                        <span className="font-semibold text-palace-green">
                          {lead.roomCode} ({lead.roomFloorLabel})
                        </span>
                        <span>·</span>
                        <span>
                          {lead.expectedDate} · {lead.timeSlot}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Thanh phân trang thật */}
          {filteredLeads.length > 0 && (
            <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
              <span>
                Hiển thị{' '}
                <strong className="text-stone-800">
                  {(safePage - 1) * PAGE_SIZE + 1} –{' '}
                  {Math.min(safePage * PAGE_SIZE, filteredLeads.length)}
                </strong>{' '}
                trong <strong className="text-stone-800">{filteredLeads.length}</strong> yêu cầu tư
                vấn
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Trang trước"
                  className="w-8 h-8 rounded-lg border border-stone-200 flex items-center justify-center text-stone-600 hover:border-palace-emerald hover:text-palace-emerald disabled:opacity-40 cursor-pointer"
                >
                  <FiChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }).map((_, i) => {
                  const p = i + 1
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setCurrentPage(p)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        p === safePage
                          ? 'bg-palace-green text-palace-gold'
                          : 'border border-stone-200 text-stone-600 hover:border-palace-emerald'
                      }`}
                    >
                      {p}
                    </button>
                  )
                })}
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  aria-label="Trang tiếp theo"
                  className="w-8 h-8 rounded-lg border border-stone-200 flex items-center justify-center text-stone-600 hover:border-palace-emerald hover:text-palace-emerald disabled:opacity-40 cursor-pointer"
                >
                  <FiChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Cột phải: Chi tiết chăm sóc & Lịch sử ghi chú */}
        {selectedLead && (
          <LeadDetailPanel
            key={`${selectedLead.id}-${selectedLead.status}-${selectedLead.assignedSale ?? ''}`}
            lead={selectedLead}
            isAdmin={isAdmin}
            saleOptions={saleOptions}
            onSave={(patch) => updateInquiry(selectedLead.id, patch)}
          />
        )}
      </div>

      {/* Modal nhập khách gọi Hotline / Walk-in */}
      <HotlineLeadModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreated={(id) => {
          setSelectedLeadId(id)
          setActiveTab('all')
          setCurrentPage(1)
        }}
      />
    </div>
  )
}

interface LeadDetailPanelProps {
  lead: MockInquiry
  isAdmin: boolean
  saleOptions: string[]
  onSave: (patch: {
    status?: MockInquiry['status']
    assignedSale?: string
    newNote?: string
  }) => void
}

function LeadDetailPanel({ lead, isAdmin, saleOptions, onSave }: LeadDetailPanelProps) {
  const [editStatus, setEditStatus] = useState<MockInquiry['status']>(lead.status)
  const [editAssignedSale, setEditAssignedSale] = useState<string>(lead.assignedSale ?? '')
  const [newNoteText, setNewNoteText] = useState('')

  const handleSave = () => {
    onSave({
      status: editStatus,
      assignedSale: editAssignedSale || undefined,
      newNote: newNoteText,
    })
    setNewNoteText('')
  }

  return (
    <div className="xl:col-span-5 rounded-2xl bg-white p-6 border-2 border-palace-gold/60 shadow-md space-y-4">
      <div>
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-semibold text-base text-palace-green">
            Chi Tiết Chăm Sóc Khách Hàng
          </h2>
          <span className="text-xs font-bold text-palace-emerald">#{lead.id}</span>
        </div>
        <p className="mt-1 text-sm font-semibold text-stone-900">
          {lead.customerName} · {lead.phone}
        </p>
        <p className="text-xs text-stone-600">
          {lead.eventType} · {lead.guestCountLabel} · Phòng {lead.roomCode} ({lead.roomFloorLabel})
          · {lead.expectedDate} ({lead.timeSlot})
        </p>
      </div>

      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-palace-gold/50 text-xs font-semibold text-amber-900">
        <FiGift className="w-3.5 h-3.5 shrink-0" />
        <span>{lead.promoNote}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-xs text-stone-500">Trạng thái tư vấn</label>
          <div className="relative">
            <select
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value as MockInquiry['status'])}
              className="w-full h-10 pl-3 pr-8 rounded-lg bg-white border border-stone-200 text-xs font-medium appearance-none truncate focus:outline-none focus:border-palace-emerald cursor-pointer"
            >
              <option value="new">Mới chờ nhận</option>
              <option value="contacting">Đang tư vấn báo giá</option>
              <option value="won">Đã chốt / Đặt cọc</option>
              <option value="cancelled">Đã hủy</option>
            </select>
            <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-stone-500">
            Sale phụ trách {isAdmin ? '(Admin gán)' : ''}
          </label>
          <div className="relative">
            <select
              value={editAssignedSale}
              disabled={!isAdmin}
              onChange={(e) => setEditAssignedSale(e.target.value)}
              className="w-full h-10 pl-3 pr-8 rounded-lg bg-white border border-stone-200 text-xs font-medium appearance-none truncate focus:outline-none focus:border-palace-emerald disabled:bg-stone-50 disabled:text-stone-500 cursor-pointer"
            >
              <option value="">Chưa gán Sale</option>
              {saleOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-editorial-cream p-4 border border-stone-200/80 space-y-2.5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-amber-900">
          LỊCH SỬ GHI CHÚ CHĂM SÓC ({lead.notes.length})
        </p>
        {lead.notes.length === 0 ? (
          <p className="text-xs text-stone-500 italic">Chưa có ghi chú chăm sóc nào.</p>
        ) : (
          <div className="space-y-2 text-xs text-stone-700 leading-relaxed max-h-48 overflow-y-auto pr-1">
            {lead.notes.map((n, i) => (
              <p key={i} className="flex items-start gap-2">
                <FiClock className="w-3.5 h-3.5 text-amber-800 shrink-0 mt-0.5" />
                <span>
                  <strong>
                    {n.time} ({n.author}):
                  </strong>{' '}
                  {n.content}
                </span>
              </p>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <label className="text-xs text-stone-500">Thêm ghi chú chăm sóc mới</label>
        <textarea
          rows={2}
          value={newNoteText}
          onChange={(e) => setNewNoteText(e.target.value)}
          placeholder="Gọi xác nhận lịch khảo sát sảnh, gửi thêm menu..."
          className="w-full p-3 rounded-lg border border-stone-200 text-xs focus:outline-none focus:border-palace-emerald"
        />
      </div>

      <button
        type="button"
        onClick={handleSave}
        className="w-full py-2.5 rounded-lg bg-palace-gold hover:bg-amber-500 text-palace-dark font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
      >
        Lưu Ghi Chú &amp; Cập Nhật
      </button>
    </div>
  )
}
