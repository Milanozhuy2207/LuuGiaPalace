import { useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react'
import { FiChevronDown, FiImage, FiTrash2, FiUploadCloud, FiX } from 'react-icons/fi'
import { useAppStore } from '../../context/useAppStore'

interface MediaUploadModalProps {
  isOpen: boolean
  onClose: () => void
}

interface PendingFile {
  id: string
  name: string
  url: string
}

export default function MediaUploadModal({ isOpen, onClose }: MediaUploadModalProps) {
  const { addUploadedMedia, pushToast } = useAppStore()
  const [target, setTarget] = useState<'decor' | 'menu' | 'room'>('decor')
  const [pendingFiles, setPendingFiles] = useState<PendingFile[]>([])
  const [isDragging, setIsDragging] = useState(false)

  if (!isOpen) return null

  const ingestFileList = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return
    const next: PendingFile[] = []
    Array.from(fileList).forEach((file) => {
      if (!file.type.startsWith('image/')) return
      next.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        name: file.name,
        url: URL.createObjectURL(file),
      })
    })
    setPendingFiles((prev) => [...prev, ...next])
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    ingestFileList(e.target.files)
    e.target.value = ''
  }

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault()
    setIsDragging(false)
    ingestFileList(e.dataTransfer.files)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (pendingFiles.length === 0) {
      pushToast('Vui lòng chọn ít nhất 1 ảnh trước khi tải lên.', 'error')
      return
    }
    addUploadedMedia(
      target,
      pendingFiles.map((f) => ({ name: f.name, url: f.url })),
    )
    setPendingFiles([])
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 bg-palace-dark/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-palace-gold/40 overflow-hidden">
        <div className="px-6 py-4 bg-editorial-cream border-b border-stone-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-palace-green text-palace-gold flex items-center justify-center">
              <FiUploadCloud className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-serif text-xl font-semibold text-palace-green">
                Tải ảnh Phòng / Decor / Thực đơn
              </h3>
              <p className="text-xs text-stone-500">
                Hỗ trợ JPG, PNG, WebP · Ảnh sẽ cập nhật trực tiếp lên giao diện Public
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="p-2 rounded-lg text-stone-500 hover:bg-stone-200/70 cursor-pointer"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <form className="p-6 space-y-4 overflow-y-auto" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <label className="text-xs font-medium text-stone-700">Thư mục đích</label>
            <div className="relative">
              <select
                value={target}
                onChange={(e) => setTarget(e.target.value as 'decor' | 'menu' | 'room')}
                className="w-full h-10 pl-3.5 pr-9 rounded-lg bg-white border border-stone-200 text-sm appearance-none focus:outline-none focus:border-palace-emerald cursor-pointer"
              >
                <option value="decor">Bộ sưu tập Decor 0 Đồng</option>
                <option value="menu">Trang Thực đơn (Flipbook)</option>
                <option value="room">Ảnh không gian Phòng / Hội trường</option>
              </select>
              <FiChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <label
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`flex flex-col items-center justify-center gap-2.5 p-7 rounded-xl border-2 border-dashed transition-colors cursor-pointer text-center ${
              isDragging
                ? 'border-palace-emerald bg-emerald-50'
                : 'border-palace-emerald/40 bg-editorial-cream/50 hover:bg-editorial-cream'
            }`}
          >
            <span className="w-12 h-12 rounded-full bg-white shadow-xs text-palace-emerald flex items-center justify-center">
              <FiImage className="w-5 h-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-stone-800">
                Kéo thả ảnh vào đây hoặc bấm để chọn file
              </p>
              <p className="mt-0.5 text-xs text-stone-500">
                Có thể chọn nhiều ảnh cùng lúc để xem trước và lưu
              </p>
            </div>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {pendingFiles.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-palace-green">
                Đã chọn {pendingFiles.length} ảnh sẵn sàng tải lên:
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {pendingFiles.map((file) => (
                  <div
                    key={file.id}
                    className="relative rounded-lg overflow-hidden border border-stone-200 aspect-[4/3] bg-stone-100 group"
                  >
                    <img src={file.url} alt={file.name} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() =>
                        setPendingFiles((prev) => prev.filter((item) => item.id !== file.id))
                      }
                      aria-label="Xóa ảnh"
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
                    >
                      <FiTrash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-stone-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-stone-200 text-stone-600 text-xs sm:text-sm font-medium hover:bg-stone-50 cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-palace-green hover:bg-palace-emerald text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Lưu {pendingFiles.length > 0 ? `(${pendingFiles.length} ảnh)` : 'lên hệ thống'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
