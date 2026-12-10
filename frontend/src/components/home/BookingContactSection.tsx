import { FiChevronLeft, FiChevronRight, FiGift, FiMapPin, FiPhoneCall } from 'react-icons/fi'
import { BRAND_INFO, MOCK_ROOMS, TIME_SLOTS } from '../../data/mockData'

const CALENDAR_DAYS = [
  null,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
]

export default function BookingContactSection() {
  // TODO [LOGIC - FEN]:
  // 1. Quản lý state form (customerName, phone, eventType, guestCount, roomCode, selectedDate, selectedSlot, note)
  // 2. Tính toán tự động điều kiện mở khóa ưu đãi: nếu số bàn >= 6 -> hiển thị badge "Đủ ĐK tặng Chú hề + Free Decor"
  // 3. Validate SĐT Việt Nam & gọi API POST /api/inquiries (kèm trạng thái loading / thông báo gửi thành công)

  return (
    <section id="lien-he" className="py-20 lg:py-24 bg-editorial-cream">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* CỘT TRÁI (~58% = 7 cột): Form đặt lịch tư vấn kèm Lịch chọn ngày nền tối & Lưới chọn khung giờ (Chuẩn Lạc Hồng Palace) */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <h2 className="font-serif text-3xl sm:text-[38px] font-medium text-stone-900">
              Đặt lịch xem phòng &amp; Nhận báo giá ưu đãi
            </h2>
            <p className="mt-1.5 text-sm text-stone-600">
              Để lại thông tin để Sale Lưu Gia kiểm tra phòng trống, gửi mẫu Decor &amp; báo giá
              thực đơn chi tiết qua Zalo.
            </p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            {/* Hàng 1: Họ tên + Số điện thoại */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Họ và tên anh/chị *"
                className="w-full h-12 px-4 rounded-[6px] bg-white border border-stone-200 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
              />
              <input
                type="tel"
                placeholder="Số điện thoại Zalo liên hệ *"
                className="w-full h-12 px-4 rounded-[6px] bg-white border border-stone-200 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
              />
            </div>

            {/* Hàng 2: Loại tiệc + Số lượng khách / Số bàn */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                defaultValue="thoi-noi"
                className="w-full h-12 px-4 rounded-[6px] bg-white border border-stone-200 text-sm text-stone-800 focus:outline-none focus:border-palace-emerald"
              >
                <option value="thoi-noi">Tiệc thôi nôi / Sinh nhật bé</option>
                <option value="sinh-nhat">Tiệc sinh nhật / Họp mặt gia đình</option>
                <option value="vip">Tiếp khách Phòng VIP riêng tư</option>
                <option value="hoi-nghi">Hội nghị / Gala / Tổng kết công ty</option>
              </select>

              <input
                type="text"
                placeholder="Số lượng khách hoặc số bàn (VD: 60 khách ~ 6 bàn) *"
                defaultValue="65 khách (~7 bàn)"
                className="w-full h-12 px-4 rounded-[6px] bg-white border border-stone-200 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
              />
            </div>

            {/* Hàng 3: Hạng phòng quan tâm */}
            <select
              defaultValue="HTL"
              className="w-full h-12 px-4 rounded-[6px] bg-white border border-stone-200 text-sm text-stone-800 focus:outline-none focus:border-palace-emerald"
            >
              <option value="">-- Chọn Hạng phòng / Hội trường muốn tham khảo --</option>
              {MOCK_ROOMS.map((room) => (
                <option key={room.id} value={room.code}>
                  Tầng {room.floor} — {room.name} ({room.capacityLabel})
                </option>
              ))}
            </select>

            {/* Hàng 4: Lịch chọn ngày nền tối (Trái) + Lưới khung giờ 30 phút (Phải) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              {/* Lịch Inline nền tối */}
              <div className="rounded-xl bg-[#0E221B] text-white p-4 shadow-md">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <button
                    type="button"
                    aria-label="Tháng trước"
                    className="p-1 rounded hover:bg-white/10 text-palace-gold cursor-pointer"
                  >
                    <FiChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-semibold text-palace-gold">Tháng 12 · 2026</span>
                  <button
                    type="button"
                    aria-label="Tháng sau"
                    className="p-1 rounded hover:bg-white/10 text-palace-gold cursor-pointer"
                  >
                    <FiChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-palace-gold/80">
                  {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>

                <div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs">
                  {CALENDAR_DAYS.map((day, idx) =>
                    day === null ? (
                      <span key={`empty-${idx}`} />
                    ) : (
                      <button
                        key={day}
                        type="button"
                        className={`h-8 rounded-md transition-colors cursor-pointer ${
                          day === 20
                            ? 'bg-palace-emerald text-white font-semibold shadow-xs'
                            : 'text-stone-200 hover:bg-white/10'
                        }`}
                      >
                        {day}
                      </button>
                    ),
                  )}
                </div>
              </div>

              {/* Lưới chọn khung giờ tiệc */}
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-600">
                  Chọn khung giờ dự kiến đón khách:
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = slot === '18:00'
                    return (
                      <button
                        key={slot}
                        type="button"
                        className={`py-2.5 rounded-[6px] text-xs font-medium border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-palace-emerald text-white border-palace-emerald shadow-xs'
                            : 'bg-white text-stone-700 border-stone-200 hover:border-palace-emerald'
                        }`}
                      >
                        {slot}
                      </button>
                    )
                  })}
                </div>

                {/* Hộp tự động nhắc quyền lợi ưu đãi */}
                <div className="p-3 rounded-lg bg-amber-50/90 border border-palace-gold/50 text-xs text-amber-950 leading-relaxed flex items-start gap-2">
                  <FiGift className="w-4 h-4 text-palace-emerald shrink-0 mt-0.5" />
                  <span>
                    <strong>Quyền lợi dự kiến (~7 bàn):</strong> Đủ điều kiện nhận{' '}
                    <strong>Gói Decor 0 Đồng</strong> (khi bill chưa thuế ≥ 6tr) +{' '}
                    <strong>Tặng Chú hề hoạt náo</strong>!
                  </span>
                </div>
              </div>
            </div>

            {/* Ghi chú yêu cầu đặc biệt */}
            <textarea
              rows={3}
              placeholder="Yêu cầu đặc biệt (ví dụ: mẫu Decor màu xanh cho bé trai 1 tuổi, cần báo giá menu hải sản 3 triệu/bàn...)"
              className="w-full p-4 rounded-[6px] bg-white border border-stone-200 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-palace-emerald"
            />

            {/* Nút Gửi Yêu Cầu màu Đỏ Coral tương phản cao chuẩn Lạc Hồng Palace */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-[6px] bg-palace-coral hover:bg-[#d65342] text-white font-semibold text-sm tracking-wide shadow-md transition-colors cursor-pointer"
            >
              Gửi yêu cầu nhận tư vấn &amp; giữ ưu đãi
            </button>

            <p className="text-xs text-stone-500">
              *Thông thường, bộ phận Sale Lưu Gia Palace sẽ liên hệ phản hồi trong vòng 5 phút.
            </p>
          </form>
        </div>

        {/* CỘT PHẢI (~42% = 5 cột): Thẻ Liên hệ nền tối hoạ tiết kiến trúc + Bản đồ vị trí */}
        <div className="lg:col-span-5 rounded-2xl bg-palace-dark text-white p-7 sm:p-9 border border-palace-gold/30 shadow-xl space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-palace-emerald">
              [ CONTACT ]
            </p>
            <h3 className="font-serif text-3xl sm:text-[36px] font-medium text-white">
              Liên hệ ngay
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Đội ngũ tư vấn tiệc Lưu Gia Palace luôn sẵn sàng gửi hình ảnh thực tế từng phòng
              trống tại <strong>Tầng 1 &amp; Tầng 5 – 7</strong>, bộ mẫu Decor mới nhất và thực đơn
              tối ưu ngân sách của gia đình &amp; doanh nghiệp.
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="flex items-center gap-2.5 text-palace-gold font-semibold">
              <FiPhoneCall className="w-4 h-4 shrink-0" />
              <span>
                {BRAND_INFO.hotlinePrimary} – {BRAND_INFO.hotlineSecondary}
              </span>
            </p>
            <p className="flex items-start gap-2.5 text-stone-200">
              <FiMapPin className="w-4 h-4 text-palace-gold shrink-0 mt-1" />
              <span>{BRAND_INFO.address}</span>
            </p>
          </div>

          <div className="pt-2 border-t border-white/10 space-y-3">
            <h4 className="font-serif text-2xl font-medium text-white">Vị trí Lưu Gia Palace</h4>
            {/* Khung nhúng Google Maps */}
            <div className="rounded-xl overflow-hidden border border-white/15 bg-stone-800 h-[230px]">
              <iframe
                title="Bản đồ Lưu Gia Palace 35 Nguyễn Đức Cảnh Hải Phòng"
                src="https://www.google.com/maps?q=35+Nguy%E1%BB%85n+%C4%90%E1%BB%A9c+C%E1%BA%A3nh,+L%C3%AA+Ch%C3%A2n,+H%E1%BA%A3i+Ph%C3%B2ng&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
