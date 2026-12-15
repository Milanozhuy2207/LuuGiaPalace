import { FiArrowRight, FiCheckCircle, FiTag } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../../context/useAppStore'
import { DECOR_ADDON_PRICES, DECOR_PRICING_TIERS } from '../../data/mockData'

interface DecorPricingSectionProps {
  showAddonsTable?: boolean
}

export default function DecorPricingSection({ showAddonsTable = true }: DecorPricingSectionProps) {
  const { prefillBooking } = useAppStore()
  const navigate = useNavigate()

  const handleChooseTier = (tierName: string, promoPrice: string) => {
    prefillBooking({
      eventType: 'be-trai',
      note: `Quan tâm "${tierName}" (${promoPrice}). Nhờ Sale tư vấn mẫu phù hợp và báo giá thực đơn tiệc cho bé.`,
    })
    navigate('/lien-he')
  }

  return (
    <section id="bang-gia-decor" className="py-18 lg:py-22 bg-editorial-cream border-y border-stone-200/70">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-palace-emerald">
              [ BẢNG GIÁ THÀNH MẪU DECOR · MINH BẠCH ]
            </p>
            <h2 className="font-serif text-3xl sm:text-[42px] leading-tight font-medium text-palace-green">
              Bảng giá gói trang trí Thôi nôi &amp; Sinh nhật bé
            </h2>
          </div>
          <p className="text-sm text-stone-600 max-w-md leading-relaxed">
            Niêm yết rõ giá trị từng gói mẫu Decor để bố mẹ dễ so sánh — <strong>tặng miễn phí 0đ</strong>{' '}
            khi đạt định mức hóa đơn tiệc, tuyệt đối không phát sinh phụ phí ẩn.
          </p>
        </div>

        {/* 3 Gói giá Decor chính */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {DECOR_PRICING_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all ${
                tier.featured
                  ? 'bg-palace-green text-white border-2 border-palace-gold shadow-2xl'
                  : 'bg-white text-stone-900 border border-stone-200/80 shadow-xs hover:shadow-md'
              }`}
            >
              <div className="space-y-4">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] font-bold tracking-wider uppercase ${
                    tier.featured
                      ? 'bg-palace-gold text-palace-dark'
                      : 'bg-editorial-cream text-palace-emerald border border-palace-gold/40'
                  }`}
                >
                  <FiTag className="w-3 h-3" />
                  {tier.badge}
                </span>

                <div>
                  <h3
                    className={`font-serif text-2xl sm:text-[28px] font-semibold ${
                      tier.featured ? 'text-white' : 'text-stone-900'
                    }`}
                  >
                    {tier.name}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-3 flex-wrap">
                    <span
                      className={`font-serif text-4xl font-bold ${
                        tier.featured ? 'text-palace-gold' : 'text-palace-green'
                      }`}
                    >
                      {tier.promoPrice}
                    </span>
                    <span
                      className={`text-sm line-through ${
                        tier.featured ? 'text-stone-300/80' : 'text-stone-400'
                      }`}
                    >
                      Giá lẻ {tier.originalPrice}
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      tier.featured ? 'text-stone-200' : 'text-stone-600'
                    }`}
                  >
                    {tier.condition}
                  </p>
                </div>

                <ul
                  className={`pt-4 border-t space-y-2.5 text-xs sm:text-[13.5px] ${
                    tier.featured ? 'border-white/15 text-stone-100' : 'border-stone-100 text-stone-700'
                  }`}
                >
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <FiCheckCircle
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.featured ? 'text-palace-gold' : 'text-palace-emerald'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleChooseTier(tier.name, tier.promoPrice)}
                className={`w-full py-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  tier.featured
                    ? 'bg-palace-gold hover:bg-[#e1bd48] text-palace-dark'
                    : 'bg-palace-green hover:bg-palace-emerald text-white'
                }`}
              >
                <span>Chọn gói này &amp; nhận báo giá</span>
                <FiArrowRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>

        {/* Bảng giá hạng mục phụ kiện & dịch vụ tiệc đi kèm (chỉ hiển thị trên trang /bang-gia) */}
        {showAddonsTable && (
          <div className="rounded-2xl bg-white border border-stone-200/80 shadow-xs overflow-hidden">
            <div className="px-6 py-4 bg-[#FAF9F5] border-b border-stone-200/80 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-palace-green">
                Bảng giá chi tiết dịch vụ &amp; phụ kiện tiệc bé đi kèm
              </h3>
              <span className="text-xs font-medium text-palace-emerald">
                Cam kết rõ ràng — không phụ thu ẩn
              </span>
            </div>
            <div className="divide-y divide-stone-100">
              {DECOR_ADDON_PRICES.map((row) => (
                <div
                  key={row.name}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-stone-50/70 transition-colors"
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-stone-900">{row.name}</p>
                    <p className="text-xs text-stone-500">{row.note}</p>
                  </div>
                  <span className="text-sm font-bold text-palace-emerald whitespace-nowrap">
                    {row.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
