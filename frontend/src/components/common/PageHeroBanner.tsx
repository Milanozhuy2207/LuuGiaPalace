import { FiChevronRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

interface BreadcrumbItem {
  label: string
  to?: string
}

interface PageHeroBannerProps {
  eyebrow: string
  title: string
  subtitle: string
  backgroundImage: string
  breadcrumbs: BreadcrumbItem[]
}

export default function PageHeroBanner({
  eyebrow,
  title,
  subtitle,
  backgroundImage,
  breadcrumbs,
}: PageHeroBannerProps) {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-palace-dark text-white overflow-hidden border-b border-palace-gold/25">
      <img
        src={backgroundImage}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover object-center opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-palace-dark/94 via-palace-dark/80 to-palace-dark/88" />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10 space-y-4">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-stone-300"
        >
          <Link to="/" className="hover:text-palace-gold transition-colors whitespace-nowrap">
            Trang chủ
          </Link>
          {breadcrumbs.map((crumb) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <FiChevronRight className="w-3.5 h-3.5 text-palace-gold/70" />
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-palace-gold transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-palace-gold font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <p className="text-xs font-semibold tracking-[0.24em] uppercase text-palace-gold">
          [ {eyebrow} ]
        </p>

        <h1 className="font-serif text-3xl sm:text-5xl leading-[1.12] font-medium text-white max-w-3xl">
          {title}
        </h1>

        <p className="text-sm sm:text-[15.5px] text-stone-200 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  )
}
