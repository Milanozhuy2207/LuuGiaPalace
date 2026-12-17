# Hướng dẫn Nâng cấp Google Sheet & Thông báo Sale Tức thì (Chuẩn Vòng Chấm & Bàn Giao)

File mã nguồn chuẩn đã được cập nhật sẵn tại: `docs/google-apps-script-lead.gs`.

---

## Bước 1 — Cập nhật mã Apps Script v2 (Báo Telegram/Email + Chống Spam + Đồng nhất Ngày)

1. Mở bảng Google Sheet của dự án → vào menu **Tiện ích mở rộng (Extensions) → Apps Script**.
2. Dán toàn bộ nội dung file `docs/google-apps-script-lead.gs` đè lên mã hiện tại.
3. Điền kênh nhận thông báo tức thì cho Sale ở đầu file (nên bật ít nhất 1 trong 2 kênh để demo trực tiếp trên sân khấu):
   - **Cách nhanh nhất (30 giây — Email):** Điền email nhận đơn vào `SALE_NOTIFY_EMAIL = 'email-cua-ban@gmail.com'`.
   - **Cách ấn tượng nhất khi thuyết trình (Telegram "ting" trên điện thoại):**
     - Mở Telegram tìm `@BotFather` → gõ `/newbot` → lấy `TELEGRAM_BOT_TOKEN`.
     - Tạo nhóm Telegram *"Sale Trực Ca — Lưu Gia Palace"*, thêm Bot vào nhóm, gửi 1 tin nhắn rồi mở `https://api.telegram.org/bot<TOKEN>/getUpdates` để lấy `chat.id` điền vào `TELEGRAM_CHAT_ID`.
4. Bấm **Lưu (`Ctrl + S`)**.
5. Bấm **Triển khai (Deploy) → Quản lý bản triển khai (Manage deployments)** → bấm biểu tượng **Cây bút (Chỉnh sửa)** → ở mục *Phiên bản (Version)* chọn **Phiên bản mới (New version)** → bấm **Triển khai (Deploy)**.
   *(Làm cách này URL `/exec` trên Vercel giữ nguyên 100%, không phải sửa biến môi trường).*

---

## Bước 2 — Chạy 1 cú click dọn đẹp bảng Sheet & khóa quyền chia sẻ (Khớp Chính sách bảo mật)

1. Ngay trong cửa sổ Apps Script, trên thanh công cụ chọn hàm **`chuanHoaSheetVaTachDongTest`** rồi bấm nút **Chạy (Run)** 1 lần:
   - File Sheet sẽ tự đổi tên từ `"Data"` sang **`"Lưu Gia Palace – Leads đặt tiệc"`**.
   - Các dòng test (`TEST-01`) tự chuyển sang tab riêng `Test_Logs`.
   - Toàn bộ cột **Thời gian gửi** và **Ngày dự kiến** được chuẩn hóa về đúng một định dạng `dd/MM/yyyy`.
2. Gắn lịch tự động xóa dữ liệu sau 12 tháng (đúng Luật BVDLCN `91/2025/QH15`):
   - Ở cột menu trái Apps Script → bấm biểu tượng đồng hồ **Kích hoạt (Triggers) → Thêm trình kích hoạt (Add Trigger)**:
   - Chọn hàm: `donDuLieuQuaHan12Thang` → Nguồn sự kiện: *Theo thời gian (Time-driven)* → *Bộ hẹn giờ theo tháng (Monthly timer)* → Lưu.
3. **Kiểm tra nút Chia sẻ (Share) của Google Sheet:**
   - Đổi từ *"Bất kỳ ai có đường liên kết"* sang **Hạn chế (Restricted)** — chỉ thêm đúng email của đội dự án, quản lý nhà hàng (và email Mentor Tony Phong nếu anh cần chấm). Apps Script chạy bằng quyền của chủ script nên khóa Sheet về *Restricted* thì **form trên website vẫn ghi dữ liệu bình thường 100%** mà người ngoài không thể mở xem trộm!
   - Khi bàn giao chính thức cho Lưu Gia Palace: vào **Share → Chuyển quyền sở hữu (Transfer ownership)** sang tài khoản Google của nhà hàng.

---

## Bước 3 — Bật Google Analytics 4 (4 sự kiện phễu chuyển đổi)

Website đã gắn sẵn mã theo dõi 4 sự kiện GA4 trong `src/utils/analytics.ts`:
1. `view_room_detail` (Khách xem chi tiết phòng)
2. `select_decor_concept` (Khách bấm chọn mẫu Decor 0đ)
3. `click_contact_channel` (Khách bấm nút Zalo hoặc Gọi Hotline)
4. `generate_lead` (Khách gửi form đặt tiệc thành công)

Chỉ cần tạo Property trên [Google Analytics](https://analytics.google.com/), copy mã `G-XXXXXXXXXX` và thêm biến môi trường `VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX` trên **Vercel → Settings → Environment Variables** rồi bấm Redeploy.
