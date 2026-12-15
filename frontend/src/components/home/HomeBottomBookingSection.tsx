import { useState, type FormEvent } from 'react'
import { FiAlertCircle, FiCheckCircle, FiChevronDown, FiExternalLink } from 'react-icons/fi'
import { useAppStore } from '../../context/useAppStore'
import { BRAND_INFO } from '../../data/mockData'

const TABLE_PRESETS = [
  { value: '1 – 2 bàn (Phòng VIP)', roomCode: 'V3', floor: 'Tầng 1', tables: 2 },
  { value: '3 – 5 bàn (Hội trường nhỏ · Decor 0đ)', roomCode: 'HTN', floor: 'Tầng 5', tables: 4 },
  { value: '6 – 10 bàn (Tặng Chú hề + Decor 0đ)', roomCode: 'HTL', floor: 'Tầng 5', tables: 8 },
  { value: 'Trên 10 bàn (Hội trường lớn Tầng 5 & 7)', roomCode: 'HTL 2', floor: 'Tầng 7', tables: 14 },
]

const SHIFT_SLOTS = [
  'Trưa (11h00)',
  'Trưa (11h30)',
  'Chiều (17h30)',
  'Tối (18h00)',
  'Tối (18h30)',
]

function isValidVietnamesePhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s.-]/g, '')
  return /^0(3|5|7|8|9)\d{8}$/.test(cleaned)
}

function formatIsoToVn(isoDate: string): string {
  const [y, m, d] = isoDate.split('-')
  if (!y || !m || !d) return isoDate
  return `${d}/${m}/${y}`
}

export default function HomeBottomBookingSection() {
  const { addInquiry, pushToast, bookingNote, setBookingNote } = useAppStore()

  const [parentName, setParentName] = useState('')
  const [phone, setPhone] = useState('')
  const [dateIso, setDateIso] = useState('2026-12-20')
  const [timeShift, setTimeShift] = useState(SHIFT_SLOTS[0])
  const [partyCategory, setPartyCategory] = useState<'be-trai' | 'be-gai'>('be-trai')
  const [tablePreset, setTablePreset] = useState(TABLE_PRESETS[0].value)
  const [formError, setFormError] = useState('')
  const [submittedCode, setSubmittedCode] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setFormError('')
    setSubmittedCode(null)

    if (!parentName.trim()) {
      setFormError('Vui lòng nhập họ và tên bố/mẹ để Sale liên hệ tư vấn.')
      return
    }
    if (!isValidVietnamesePhone(phone)) {
      setFormError('Số điện thoại chưa đúng định dạng Việt Nam (10 số, bắt đầu 03/05/07/08/09).')
      return
    }

    const preset = TABLE_PRESETS.find((t) => t.value === tablePreset) ?? TABLE_PRESETS[0]
    const eventLabel = partyCategory === 'be-trai' ? 'Sinh nhật bé trai' : 'Sinh nhật bé gái'
    const vnDate = formatIsoToVn(dateIso)

    const created = addInquiry({
      customerName: parentName.trim(),
      phone: phone.trim(),
      eventType: eventLabel,
      guestCountLabel: preset.value,
      roomCode: preset.roomCode,
      roomFloorLabel: preset.floor,
      expectedDate: vnDate,
      timeSlot: timeShift,
      promoNote:
        preset.tables >= 6
          ? 'Đủ ĐK: Trọn gói Decor 0đ + Tặng Chú hề + Free mang rượu'
          : 'Tư vấn gói Decor 0đ (bill ≥ 6tr) + Free mang rượu',
      initialNote:
        bookingNote.trim() ||
        `Đặt tiệc ${eventLabel} ngày ${vnDate} (${timeShift}) — ${preset.value}.`,
      source: 'Form Đặt tiệc cho bé (Trang chủ)',
    })

    setSubmittedCode(created.id)
    setParentName('')
    setPhone('')
    setBookingNote('')
    pushToast(`Đã tiếp nhận yêu cầu #${created.id}! Sale sẽ nhắn Zalo trong 5 phút.`, 'success')
  }

  return (
    <section
      id="dat-ban-cho-be"
      className="py-18 lg:py-24 bg-[#051B14] text-white border-t border-palace-gold/20"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* CỘT TRÁI (7 cột): Form trắng Đặt bàn tiệc cho bé chuẩn Ảnh 1 */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold tracking-[0.24em] uppercase text-palace-gold">
              GIỮ NGÀY &amp; ƯU ĐÃI DECOR 0Đ
            </p>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-medium text-white">
              Đặt bàn tiệc cho bé
            </h2>
            <p className="text-xs sm:text-sm text-stone-300">
              Chỉ cần tên và số điện thoại. Sale gọi lại hoặc nhắn Zalo trong 5 phút (09h00 –
              22h30).
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white p-6 sm:p-8 text-stone-900 shadow-2xl space-y-4"
          >
            {/* Hàng 1: Họ tên bố/mẹ + SĐT Zalo */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Họ và tên bố/mẹ *
                </label>
                <input
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="w-full h-11 px-3.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Số điện thoại / Zalo *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09xx xxx xxx"
                  className="w-full h-11 px-3.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
                />
              </div>
            </div>

            {/* Hàng 2: Ngày tổ chức + Khung giờ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">Ngày tổ chức</label>
                <input
                  type="date"
                  value={dateIso}
                  onChange={(e) => setDateIso(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-stone-200 text-sm text-stone-700 focus:outline-none focus:border-palace-emerald"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">Khung giờ</label>
                <div className="relative">
                  <select
                    value={timeShift}
                    onChange={(e) => setTimeShift(e.target.value)}
                    className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-white border border-stone-200 text-sm text-stone-700 appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                  >
                    {SHIFT_SLOTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Hàng 3: Loại tiệc (chỉ 2 lựa chọn Sinh nhật bé trai / Sinh nhật bé gái) + Số bàn */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">Loại tiệc</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPartyCategory('be-trai')}
                    className={`h-11 px-3 rounded-xl text-xs sm:text-[13px] font-semibold border transition-all cursor-pointer ${
                      partyCategory === 'be-trai'
                        ? 'bg-palace-green text-white border-palace-green shadow-xs'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-palace-emerald'
                    }`}
                  >
                    Sinh nhật bé trai
                  </button>
                  <button
                    type="button"
                    onClick={() => setPartyCategory('be-gai')}
                    className={`h-11 px-3 rounded-xl text-xs sm:text-[13px] font-semibold border transition-all cursor-pointer ${
                      partyCategory === 'be-gai'
                        ? 'bg-palace-green text-white border-palace-green shadow-xs'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-palace-emerald'
                    }`}
                  >
                    Sinh nhật bé gái
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-stone-700">
                  Số bàn dự kiến (10 khách/bàn)
                </label>
                <div className="relative">
                  <select
                    value={tablePreset}
                    onChange={(e) => setTablePreset(e.target.value)}
                    className="w-full h-11 pl-3.5 pr-9 rounded-xl bg-white border border-stone-200 text-xs sm:text-sm text-stone-700 appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
                  >
                    {TABLE_PRESETS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.value}
                      </option>
                    ))}
                  </select>
                  <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Hàng 4: Tên bé & ghi chú */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-stone-700">
                Tên bé &amp; ghi chú (concept decor, món kiêng...)
              </label>
              <input
                type="text"
                value={bookingNote}
                onChange={(e) => setBookingNote(e.target.value)}
                placeholder="VD: Bé Bơ, bé gái, thích màu hồng, chọn mẫu DC-01..."
                className="w-full h-11 px-3.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:border-palace-emerald"
              />
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                <FiAlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {submittedCode && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-palace-emerald/40 text-xs text-palace-green flex items-start gap-2.5">
                <FiCheckCircle className="w-4 h-4 text-palace-emerald shrink-0 mt-0.5" />
                <span>
                  Đã tiếp nhận yêu cầu <strong>#{submittedCode}</strong>! Sale Lưu Gia Palace sẽ
                  liên hệ gửi ảnh phòng trống &amp; mẫu Decor qua Zalo trong vòng 5 phút.
                </span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-palace-green hover:bg-palace-emerald text-palace-gold hover:text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors shadow-lg cursor-pointer"
            >
              Gửi &amp; nhận báo giá trong 5 phút
            </button>

            <p className="text-center text-[11px] text-stone-400">
              Thông tin chỉ dùng để Lưu Gia Palace liên hệ tư vấn tiệc.
            </p>
          </form>
        </div>

        {/* CỘT PHẢI (5 cột): Google Maps + Hộp Liên hệ kèm nút Chỉ đường & Chat Zalo chuẩn Ảnh 1 */}
        <div className="lg:col-span-5 space-y-5 lg:pt-2">
          <div className="relative z-0 isolate rounded-2xl overflow-hidden border border-white/15 bg-palace-green/40 h-[250px] shadow-xl">
            <iframe
              title="Bản đồ Google Maps - 35 Nguyễn Đức Cảnh, Hải Phòng"
              src="https://www.google.com/maps?q=35+Nguy%E1%BB%85n+%C4%90%E1%BB%A9c+C%E1%BA%A3nh,+L%C3%AA+Ch%C3%A2n,+H%E1%BA%A3i+Ph%C3%B2ng&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="rounded-2xl bg-white/[0.04] border border-white/12 p-6 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-palace-gold">Địa chỉ</p>
              <p className="text-sm text-stone-200 leading-relaxed">{BRAND_INFO.address}</p>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-palace-gold">Hotline đặt tiệc</p>
              <p className="text-lg font-bold text-white tracking-wide">
                <a
                  href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
                  className="hover:text-palace-gold transition-colors"
                >
                  {BRAND_INFO.hotlinePrimary}
                </a>{' '}
                ·{' '}
                <a
                  href={`tel:${BRAND_INFO.hotlineSecondary.replace(/\s/g, '')}`}
                  className="hover:text-palace-gold transition-colors"
                >
                  {BRAND_INFO.hotlineSecondary}
                </a>
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-palace-gold">Giờ mở cửa</p>
              <p className="text-sm text-stone-200">{BRAND_INFO.openHours}</p>
            </div>

            <div className="pt-2 grid grid-cols-2 gap-3">
              <a
                href={BRAND_INFO.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 px-4 rounded-full border border-white/25 hover:border-palace-gold text-white hover:text-palace-gold text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Chỉ đường</span>
                <FiExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={`https://zalo.me/${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="py-2.5 px-4 rounded-full bg-[#0B66FF] hover:bg-[#0953D4] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center transition-colors shadow-md"
              >
                Chat Zalo
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
