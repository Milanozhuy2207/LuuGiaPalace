import { FiLock, FiMail, FiPhoneCall, FiShield } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import PageHeroBanner from '../../components/common/PageHeroBanner'
import { BRAND_INFO } from '../../data/mockData'

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHeroBanner
        eyebrow="PHÁP LÝ & BẢO MẬT · LUẬT 91/2025/QH15"
        title="Chính sách bảo mật & Bảo vệ dữ liệu cá nhân"
        subtitle="Minh bạch về loại thông tin Lưu Gia Palace tiếp nhận, mục đích sử dụng, thời hạn lưu trữ và quyền yêu cầu chỉnh sửa hoặc xóa dữ liệu của khách hàng."
        backgroundImage="/photos/spaces/vip-room-1.webp"
        breadcrumbs={[{ label: 'Chính sách bảo mật' }]}
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[920px] mx-auto px-6 lg:px-10 space-y-10 text-sm sm:text-[15px] leading-relaxed text-stone-700">
          <div className="rounded-2xl bg-editorial-cream border border-stone-200/80 p-6 flex items-start gap-3.5">
            <FiShield className="w-6 h-6 text-palace-emerald shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold text-stone-900">
                Áp dụng theo Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 &amp; Nghị định
                356/2025/NĐ-CP
              </p>
              <p className="text-xs sm:text-sm text-stone-600">
                Cập nhật lần cuối: 01/2026 · Đơn vị kiểm soát dữ liệu:{' '}
                <strong>Lưu Gia Palace</strong> ({BRAND_INFO.address}).
              </p>
            </div>
          </div>

          <article className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
              1. Dữ liệu cá nhân được thu thập
            </h2>
            <p>
              Khi anh/chị chủ động điền biểu mẫu tư vấn đặt tiệc trên website và đánh dấu xác nhận
              đồng ý, chúng tôi chỉ tiếp nhận các thông tin cơ bản phục vụ tư vấn tiệc:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-stone-600">
              <li>Họ và tên người liên hệ (bố/mẹ hoặc người đại diện đặt tiệc).</li>
              <li>Số điện thoại / tài khoản Zalo để bộ phận tư vấn liên hệ lại.</li>
              <li>Ngày dự kiến tổ chức, khung giờ, loại tiệc và số lượng bàn/khách dự kiến.</li>
              <li>
                Ghi chú tự nguyện (mẫu trang trí quan tâm, lưu ý sắp xếp chỗ ngồi).{' '}
                <strong>
                  Tên của bé là thông tin không bắt buộc; quý khách vui lòng không nhập thông tin
                  sức khỏe chi tiết hoặc dữ liệu cá nhân nhạy cảm vào ô ghi chú.
                </strong>
              </li>
            </ul>
          </article>

          <article className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
              2. Mục đích sử dụng thông tin
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-stone-600">
              <li>Kiểm tra tình trạng phòng trống và gửi hình ảnh phòng tiệc phù hợp.</li>
              <li>Gửi thực đơn, gợi ý mẫu trang trí và báo giá chi tiết qua điện thoại hoặc Zalo.</li>
              <li>Xác nhận, điều chỉnh hoặc hỗ trợ thông tin liên quan đến buổi tiệc đã đặt.</li>
            </ul>
            <p className="text-stone-600">
              Lưu Gia Palace <strong>không bán, không trao đổi và không chia sẻ</strong> thông tin
              cá nhân của khách hàng cho bên thứ ba vì mục đích thương mại hay quảng cáo ngoài phạm
              vi tư vấn dịch vụ của nhà hàng.
            </p>
          </article>

          <article className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
              3. Nơi lưu trữ, người có quyền xem &amp; thời hạn lưu trữ
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-stone-600">
              <li>
                <strong>Nơi lưu trữ:</strong> Bảng quản lý tiếp nhận đặt tiệc nội bộ{' '}
                <em>&ldquo;Lưu Gia Palace – Leads đặt tiệc&rdquo;</em> trên Google Workspace được
                thiết lập ở chế độ <strong>Hạn chế (Restricted)</strong> — tuyệt đối không mở công
                khai cho người lạ có đường liên kết.
              </li>
              <li>
                <strong>Đối tượng tiếp cận:</strong> Chỉ tài khoản được cấp quyền đích danh của Quản
                lý vận hành và nhân sự phụ trách tư vấn đặt tiệc (Sale trực ca) của Lưu Gia Palace
                mới có quyền truy cập để liên hệ hỗ trợ khách hàng.
              </li>
              <li>
                <strong>Thời hạn lưu trữ &amp; lịch dọn dữ liệu tự động:</strong> Tối đa{' '}
                <strong>12 tháng (365 ngày)</strong> kể từ ngày tiếp nhận yêu cầu tư vấn (hệ thống
                có trình kích hoạt tự động rà soát và xóa các bản ghi quá hạn hằng tháng), hoặc được
                xóa sớm hơn ngay khi khách hàng gửi yêu cầu.
              </li>
            </ul>
          </article>

          <article className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
              4. Bảo vệ hình ảnh trẻ em &amp; quyền riêng tư sự kiện
            </h2>
            <p className="text-stone-600">
              Mọi hình ảnh sự kiện có gương mặt hoặc thông tin nhận diện trẻ em đăng tải trên
              website và các kênh truyền thông của Lưu Gia Palace đều đã được sự đồng ý của cha mẹ
              hoặc người giám hộ hợp pháp (kèm lưu trữ xác nhận theo quy định Luật Bảo vệ dữ liệu cá
              nhân 91/2025/QH15). Phụ huynh có quyền rút lại sự đồng ý và yêu cầu gỡ hình ảnh bất cứ
              lúc nào qua Hotline của nhà hàng.
            </p>
          </article>

          <article className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
              5. Quyền của khách hàng &amp; cách yêu cầu xóa dữ liệu
            </h2>
            <p className="text-stone-600">
              Quý khách có toàn quyền yêu cầu kiểm tra, chỉnh sửa, rút lại sự đồng ý liên hệ hoặc
              yêu cầu xóa toàn bộ dữ liệu cá nhân đã gửi cho Lưu Gia Palace bất cứ lúc nào. Đầu mối
              chịu trách nhiệm tiếp nhận là <strong>Bộ phận Quản lý vận hành &amp; CSKH Lưu Gia Palace</strong>,
              cam kết xử lý hoàn tất trong vòng <strong>72 giờ</strong> qua các kênh chính thức sau:
            </p>
            <div className="rounded-xl bg-editorial-gray border border-stone-200 p-5 space-y-2.5 text-sm">
              <p className="flex items-center gap-2 font-semibold text-stone-900">
                <FiPhoneCall className="w-4 h-4 text-palace-emerald shrink-0" />
                <span>
                  Hotline / Zalo: {BRAND_INFO.hotlinePrimary} · {BRAND_INFO.hotlineSecondary}
                </span>
              </p>
              <p className="flex items-center gap-2 text-stone-700">
                <FiLock className="w-4 h-4 text-palace-emerald shrink-0" />
                <span>Trực tiếp tại quầy lễ tân: {BRAND_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2 text-stone-700">
                <FiMail className="w-4 h-4 text-palace-emerald shrink-0" />
                <span>
                  Nhắn tin qua Fanpage chính thức:{' '}
                  <a
                    href={BRAND_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-palace-emerald font-semibold hover:underline"
                  >
                    Facebook Lưu Gia Palace
                  </a>
                </span>
              </p>
            </div>
          </article>

          <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
            <Link to="/" className="text-sm font-semibold text-palace-emerald hover:underline">
              ← Quay về Trang chủ
            </Link>
            <Link
              to="/lien-he"
              className="px-6 py-2.5 rounded-full bg-palace-green hover:bg-palace-emerald text-palace-gold hover:text-white text-xs sm:text-sm font-bold transition-colors"
            >
              Đi tới trang Đặt bàn &amp; Tư vấn
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
