import { HiStar } from 'react-icons/hi2'
import { BRAND_INFO } from '../../data/mockData'

export default function IntroBentoSection() {
  // TODO [LOGIC - FEN]: Có thể gắn thêm Lightbox phóng to ảnh khi người dùng click vào 1 trong 3 ảnh Bento

  return (
    <section id="gioi-thieu" className="py-18 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Cột trái (~45% = 5 cột): Eyebrow ngoặc vuông + Serif H1 thanh mảnh + Gạch ngang xanh + 3 dòng sao vàng */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-palace-emerald">
            [ PARTY · VIP · EVENT ]
          </p>

          <h1 className="font-serif text-4xl sm:text-[46px] leading-[1.16] font-medium text-stone-900">
            Dịch vụ tổ chức tiệc sinh nhật, thôi nôi &amp; hội nghị
          </h1>

          {/* Gạch ngang xanh đặc trưng 64px */}
          <div className="w-16 h-[2px] bg-palace-emerald" />

          <p className="text-[15px] leading-relaxed text-stone-600">
            Tọa lạc tại trung tâm phố Nguyễn Đức Cảnh, <strong>Lưu Gia Palace</strong> sở hữu tổ hợp{' '}
            <strong>10 Phòng VIP riêng tư và Đại sảnh hội trường</strong> tại{' '}
            <strong>Tầng 1 và Tầng 5 – 7</strong> với sức chứa linh hoạt từ 6 đến 300 khách. Đặc
            biệt tặng trọn gói trang trí <strong>Decor 0 Đồng</strong> (hóa đơn chưa thuế từ
            6.000.000đ) và tặng <strong>Chú hề hoạt náo</strong> vui nhộn cho tiệc từ 6 bàn trở lên.
          </p>

          {/* 3 dòng thông tin gắn sao vàng chuẩn bố cục Lạc Hồng Palace */}
          <ul className="space-y-3 pt-1 text-[14.5px] font-medium text-stone-800">
            <li className="flex items-start gap-3">
              <HiStar className="w-5 h-5 text-palace-gold shrink-0 mt-0.5" />
              <span>
                Hotline đặt tiệc: {BRAND_INFO.hotlinePrimary} – {BRAND_INFO.hotlineSecondary}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <HiStar className="w-5 h-5 text-palace-gold shrink-0 mt-0.5" />
              <span>Giờ mở cửa: {BRAND_INFO.openHours}</span>
            </li>
            <li className="flex items-start gap-3">
              <HiStar className="w-5 h-5 text-palace-gold shrink-0 mt-0.5" />
              <span>Địa chỉ: {BRAND_INFO.address}</span>
            </li>
          </ul>

          <div className="pt-2">
            <a
              href="#lien-he"
              className="inline-flex items-center justify-center px-7 py-3 rounded-[6px] bg-palace-emerald text-white text-sm font-medium hover:bg-palace-green transition-colors shadow-sm"
            >
              Liên hệ ngay
            </a>
          </div>
        </div>

        {/* Cột phải (~55% = 7 cột): Bento 3 ảnh thực tế từ Google Drive (1 ảnh dọc lớn trái + 2 ảnh ngang xếp chồng phải) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Ảnh dọc cao bên trái */}
          <div className="overflow-hidden rounded-xl shadow-md h-[380px] sm:h-[516px] group">
            <img
              src="/assets/decor/decor-04.jpg"
              alt="Không gian tiệc thôi nôi thực tế tại Lưu Gia Palace"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* 2 ảnh ngang xếp chồng bên phải */}
          <div className="grid grid-rows-2 gap-5 h-[420px] sm:h-[516px]">
            <div className="overflow-hidden rounded-xl shadow-md group">
              <img
                src="/assets/decor/decor-07.jpg"
                alt="Góc Decor sinh nhật dưới đèn chùm pha lê & cửa kính view thành phố"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-xl shadow-md group">
              <img
                src="/assets/decor/decor-09.jpg"
                alt="Trang trí tiệc thôi nôi bé trai view phố đêm Hải Phòng"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
