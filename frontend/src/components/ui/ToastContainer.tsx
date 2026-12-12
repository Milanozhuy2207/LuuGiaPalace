import { FiAlertCircle, FiCheckCircle, FiInfo, FiX } from 'react-icons/fi'
import { useAppStore } from '../../context/useAppStore'

export default function ToastContainer() {
  const { toasts, dismissToast } = useAppStore()

  if (toasts.length === 0) return null

  return (
    <div
      aria-live="polite"
      className="fixed top-24 right-4 sm:right-6 z-[70] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
    >
      {toasts.map((toast) => {
        const styles =
          toast.type === 'error'
            ? 'bg-red-950/95 border-red-400/50 text-white'
            : toast.type === 'info'
              ? 'bg-palace-dark/95 border-palace-gold/60 text-white'
              : 'bg-palace-green/95 border-palace-gold/60 text-white'
        const Icon =
          toast.type === 'error'
            ? FiAlertCircle
            : toast.type === 'info'
              ? FiInfo
              : FiCheckCircle

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-xl border px-4 py-3 shadow-2xl backdrop-blur-md flex items-start gap-3 text-xs sm:text-[13px] leading-snug ${styles}`}
          >
            <Icon className="w-4 h-4 text-palace-gold shrink-0 mt-0.5" />
            <p className="flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Đóng thông báo"
              className="p-0.5 rounded hover:bg-white/10 text-white/70 hover:text-white cursor-pointer"
            >
              <FiX className="w-3.5 h-3.5" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
