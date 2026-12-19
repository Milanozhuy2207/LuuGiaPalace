import { Link } from 'react-router-dom'

interface ConsentCheckboxProps {
  id: string
  checked: boolean
  onChange: (checked: boolean) => void
  tone?: 'light' | 'dark'
}

export default function ConsentCheckbox({
  id,
  checked,
  onChange,
  tone = 'light',
}: ConsentCheckboxProps) {
  const isDark = tone === 'dark'
  return (
    <label
      htmlFor={id}
      className={`flex items-start gap-2.5 py-1 text-xs leading-relaxed cursor-pointer select-none ${
        isDark ? 'text-stone-200' : 'text-stone-600'
      }`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 w-5 h-5 sm:w-4 sm:h-4 rounded border-stone-300 text-palace-emerald focus:ring-palace-emerald shrink-0 cursor-pointer accent-[#0F5132]"
      />
      <span>
        Tôi đồng ý cho <strong>Lưu Gia Palace</strong> liên hệ tư vấn tiệc qua điện thoại/Zalo theo{' '}
        <Link
          to="/chinh-sach-bao-mat"
          className={`underline font-semibold ${
            isDark ? 'text-palace-gold hover:text-amber-300' : 'text-palace-emerald hover:text-palace-green'
          }`}
        >
          Chính sách bảo mật
        </Link>
        .
      </span>
    </label>
  )
}
