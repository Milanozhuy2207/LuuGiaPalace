# Hướng dẫn nối Form Lưu Gia Palace vào Google Sheet & Telegram (3 phút, 100% Miễn phí)

## Bước 1: Tạo Google Sheet lưu danh sách khách đặt tiệc
1. Mở [Google Sheets](https://sheets.google.com) → tạo 1 trang tính mới đặt tên: **`LuuGiaPalace - Leads Đặt Tiệc`**.
2. Trên thanh menu chọn **Tiện ích mở rộng (Extensions) → Apps Script**.
3. Xóa code mặc định trong `Code.gs`, copy toàn bộ nội dung file `docs/google-apps-script-lead.gs` dán vào.

## Bước 2: (Tùy chọn) Bật thông báo tức thì tới Telegram của Sale
1. Nhắn `/newbot` cho `@BotFather` trên Telegram để lấy `TELEGRAM_BOT_TOKEN`.
2. Thêm bot vào nhóm Sale (hoặc nhắn trực tiếp với bot) rồi lấy `TELEGRAM_CHAT_ID` bằng cách mở:
   `https://api.telegram.org/bot<TOKEN>/getUpdates`.
3. Dán `TELEGRAM_BOT_TOKEN` và `TELEGRAM_CHAT_ID` vào đầu file `Code.gs`.

## Bước 3: Triển khai Web App (Deploy)
1. Trong Apps Script, bấm **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)**.
2. Chọn loại: **Ứng dụng web (Web app)**.
   - Thực thi với tư cách: **Tôi (Me)**
   - Người có quyền truy cập: **Bất kỳ ai (Anyone)**
3. Bấm **Triển khai (Deploy)** → Cấp quyền → Copy đường dẫn **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## Bước 4: Gắn vào Vercel (hoặc chạy thử local)
- **Trên Vercel:** Vào Project → **Settings → Environment Variables** → thêm biến:
  - Key: `VITE_LEAD_WEBHOOK_URL`
  - Value: dán link `https://script.google.com/macros/s/.../exec`
  - Bấm **Save** → **Redeploy** bản mới.
- **Chạy local:** Tạo file `frontend/.env` từ `frontend/.env.example` và điền `VITE_LEAD_WEBHOOK_URL=...`.

> **Lưu ý kiểm thử:** Khi chưa cấu hình `VITE_LEAD_WEBHOOK_URL` hoặc khi mất kết nối mạng, website sẽ **không báo gửi thành công giả** mà thông báo rõ ràng kèm nút mở thẳng Zalo nhà hàng để khách không bị lỡ lịch.
