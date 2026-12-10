import { FiClock, FiGift, FiPlus, FiSearch } from 'react-icons/fi'
import { MOCK_INQUIRIES, type MockInquiry } from '../../data/mockData'

const STATUS_BADGE: Record<
  MockInquiry['status'],
  { label: string; className: string }
> = {
  new: { label: 'Mới chờ nhận', className: 'bg-blue-50 text-blue-700' },
  contacting: { label: 'Đang tư vấn', className: 'bg-amber-50 text-amber-800' },
  won: { label: 'Đã chốt / Đặt cọc', className: 'bg-emerald-50 text-emerald-700' },
  cancelled: { label: 'Đã hủy', className: 'bg-red-50 text-red-700' },
}

export default function InquiriesPage() {
  // TODO [LOGIC - FEN]:
  // 1. Gọi API GET /api/inquiries kèm AbortController, lọc theo tab trạng thái & tìm theo SĐT/tên khách
  // 2. Xử lý sự kiện chọn 1 dòng khách hàng để đổ dữ liệu sang cột "Chi Tiết Chăm Sóc" bên phải
  // 3. Xử lý nút "Nhận tư vấn" (PATCH /api/inquiries/:id/claim), đổi trạng thái, gán Sale (Admin) và thêm ghi chú mới
  const selectedLead = MOCK_INQUIRIES[0]

  const kpis = [
    { label: 'Khách mới chờ nhận', value: '02', note: '+2 yêu cầu mới hôm nay' },
    { label: 'Đang tư vấn báo giá', value: '07', note: '3 khách hẹn qua xem sảnh HTL' },
    { label: 'Đã chốt / Đặt cọc T12', value: '18', note: 'Tỷ lệ chốt thành công 64%' },
    { label: 'Hạng phòng hiển thị', value: '10 / 10', note: 'Tầng 1 & Tầng 5 – 7 hoạt động đủ' },
  ]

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
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-palace-green hover:bg-palace-emerald text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer shrink-0"
        >
          <FiPlus className="w-4 h-4" />
          Nhập khách gọi Hotline
        </button>
      </div>

      {/* 4 thẻ KPI tổng quan */}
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
          {['Tất cả (27)', 'Mới chờ nhận (2)', 'Khách của tôi (5)', 'Đã chốt / Cọc (18)'].map(
            (tab, idx) => (
              <button
                key={tab}
                type="button"
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  idx === 0
                    ? 'bg-palace-green text-palace-gold'
                    : 'bg-white text-stone-600 border border-stone-200 hover:border-palace-emerald'
                }`}
              >
                {tab}
              </button>
            ),
          )}
        </div>

        <div className="relative w-full md:w-80">
          <FiSearch className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Tìm theo SĐT hoặc tên khách hàng..."
            className="w-full h-10 pl-10 pr-4 rounded-lg bg-white border border-stone-200 text-xs sm:text-sm focus:outline-none focus:border-palace-emerald"
          />
        </div>
      </div>

      {/* Bố cục đôi: Bảng danh sách khách (7 cột) + Panel chi tiết chăm sóc (5 cột) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Cột trái: Danh sách Lead */}
        <div className="xl:col-span-7 rounded-2xl bg-white p-5 sm:p-6 border border-stone-200/80 shadow-xs space-y-4">
          <h2 className="font-semibold text-base text-palace-green">
            Danh Sách Yêu Cầu Tư Vấn Gần Nhất
          </h2>

          <div className="space-y-3">
            {MOCK_INQUIRIES.map((lead, idx) => {
              const badge = STATUS_BADGE[lead.status]
              const isSelected = idx === 0
              return (
                <div
                  key={lead.id}
                  className={`p-4 rounded-xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-amber-50/60 border-palace-gold'
                      : 'bg-editorial-cream/50 border-stone-200/70 hover:border-palace-emerald/50'
                  }`}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1">
                    <div>
                      <p className="text-sm font-semibold text-stone-900">{lead.customerName}</p>
                      <p className="text-xs font-medium text-stone-600">{lead.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-stone-700">{lead.eventType}</p>
                      <p className="text-[11.5px] text-amber-800 inline-flex items-center gap-1">
                        <FiGift className="w-3.5 h-3.5 shrink-0" />
                        <span>{lead.guestCountLabel}</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-palace-green">
                        {lead.roomCode} ({lead.roomFloorLabel})
                      </p>
                      <p className="text-[11.5px] text-stone-500">
                        {lead.expectedDate} · {lead.timeSlot}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${badge.className}`}>
                      {badge.label}
                    </span>
                    {lead.status === 'new' ? (
                      <button
                        type="button"
                        className="px-3 py-1.5 rounded-lg border border-palace-emerald text-palace-emerald hover:bg-palace-emerald hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Nhận tư vấn
                      </button>
                    ) : (
                      <span className="text-xs text-stone-500">{lead.assignedSale}</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Cột phải: Chi tiết chăm sóc & Lịch sử ghi chú */}
        <div className="xl:col-span-5 rounded-2xl bg-white p-6 border-2 border-palace-gold/60 shadow-md space-y-4">
          <div>
            <h2 className="font-semibold text-base text-palace-green">
              Chi Tiết Chăm Sóc Khách Hàng
            </h2>
            <p className="mt-1 text-sm font-semibold text-stone-900">
              {selectedLead.customerName} · {selectedLead.phone}
            </p>
            <p className="text-xs text-stone-600">
              {selectedLead.eventType} · {selectedLead.guestCountLabel} · Phòng{' '}
              {selectedLead.roomCode} ({selectedLead.roomFloorLabel})
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-palace-gold/50 text-xs font-semibold text-amber-900">
            <FiGift className="w-3.5 h-3.5 shrink-0" />
            <span>{selectedLead.promoNote}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-stone-500">Trạng thái tư vấn</label>
              <select
                defaultValue={selectedLead.status}
                className="w-full h-10 px-3 rounded-lg border border-stone-200 text-xs font-medium focus:outline-none focus:border-palace-emerald"
              >
                <option value="new">Mới chờ nhận</option>
                <option value="contacting">Đang tư vấn báo giá</option>
                <option value="won">Đã chốt / Đặt cọc</option>
                <option value="cancelled">Đã hủy</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-stone-500">Sale phụ trách (Admin gán)</label>
              <select
                defaultValue="minh-anh"
                className="w-full h-10 px-3 rounded-lg border border-stone-200 text-xs font-medium focus:outline-none focus:border-palace-emerald"
              >
                <option value="minh-anh">Sale Nguyễn Minh Anh</option>
                <option value="tuan-kiet">Sale Trần Tuấn Kiệt</option>
              </select>
            </div>
          </div>

          {/* Dòng thời gian ghi chú chăm sóc */}
          <div className="rounded-xl bg-editorial-cream p-4 border border-stone-200/80 space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-900">
              LỊCH SỬ GHI CHÚ CHĂM SÓC
            </p>
            <div className="space-y-2 text-xs text-stone-700 leading-relaxed">
              {selectedLead.notes.map((n, i) => (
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
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-stone-500">Thêm ghi chú chăm sóc mới</label>
            <textarea
              rows={2}
              placeholder="Gọi xác nhận lịch khảo sát sảnh, gửi thêm menu..."
              className="w-full p-3 rounded-lg border border-stone-200 text-xs focus:outline-none focus:border-palace-emerald"
            />
          </div>

          <button
            type="button"
            className="w-full py-2.5 rounded-lg bg-palace-gold hover:bg-amber-500 text-palace-dark font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            Lưu Ghi Chú &amp; Cập Nhật
          </button>
        </div>
      </div>
    </div>
  )
}
