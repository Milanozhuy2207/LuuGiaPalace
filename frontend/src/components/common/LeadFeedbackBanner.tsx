import { FiAlertTriangle, FiCheckCircle, FiCopy, FiPhoneCall } from 'react-icons/fi'
import { useState } from 'react'
import { BRAND_INFO } from '../../data/mockData'
import type { LeadSubmissionResult } from '../../services/leadService'

interface LeadFeedbackBannerProps {
  result: LeadSubmissionResult | null
  summaryText?: string
}

export default function LeadFeedbackBanner({ result, summaryText }: LeadFeedbackBannerProps) {
  const [copied, setCopied] = useState(false)

  if (!result) return null

  if (result.status === 'sent') {
    return (
      <div className="p-3.5 rounded-xl bg-emerald-50 border border-palace-emerald/45 text-xs text-palace-green flex items-start gap-2.5">
        <FiCheckCircle className="w-4 h-4 text-palace-emerald shrink-0 mt-0.5" />
        <p className="leading-relaxed">{result.message}</p>
      </div>
    )
  }

  const handleCopySummary = async () => {
    if (!summaryText) return
    try {
      await navigator.clipboard.writeText(summaryText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard unavailable in restricted context
    }
  }

  return (
    <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 space-y-3">
      <div className="flex items-start gap-2.5">
        <FiAlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed font-medium">{result.message}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={result.zaloUrl}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 rounded-lg bg-[#0B66FF] hover:bg-[#0953D4] text-white font-semibold transition-colors"
        >
          Nhắn Zalo Lưu Gia ngay
        </a>
        <a
          href={`tel:${BRAND_INFO.hotlinePrimary.replace(/\s/g, '')}`}
          className="px-3.5 py-2 rounded-lg bg-white border border-amber-300 hover:border-palace-emerald text-stone-800 font-semibold inline-flex items-center gap-1.5 transition-colors"
        >
          <FiPhoneCall className="w-3.5 h-3.5 text-palace-emerald" />
          <span>Gọi {BRAND_INFO.hotlinePrimary}</span>
        </a>
        {summaryText && (
          <button
            type="button"
            onClick={handleCopySummary}
            className="px-3 py-2 rounded-lg bg-white/80 hover:bg-white border border-amber-200 text-amber-900 font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <FiCopy className="w-3.5 h-3.5" />
            <span>{copied ? 'Đã sao chép nội dung' : 'Sao chép thông tin gửi Zalo'}</span>
          </button>
        )}
      </div>
    </div>
  )
}
