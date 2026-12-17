# Lưu Gia Palace — Website Đặt Tiệc Thôi Nôi & Sinh Nhật Bé Trọn Gói

Website giới thiệu không gian, thực đơn hải sản, bộ sưu tập mẫu Decor 0đ và hệ thống tiếp nhận khách đặt tiệc tự động (chia đơn xoay vòng nhiều Sale trên Google Sheet) dành cho **Trung tâm tiệc Lưu Gia Palace** (`35 Nguyễn Đức Cảnh, Lê Chân, Hải Phòng`).

- **Live Demo:** https://luu-gia-palace.vercel.app
- **Quy mô không gian:** `6 Phòng VIP & 4 Hội trường` (10 không gian tại Tầng 1, 5, 6, 7)
- **Tech Stack:** React 19 · TypeScript · Tailwind CSS v4 · Vite 8 · Google Apps Script (Serverless Lead Pipeline & Round-Robin Sale Assignment) · GA4 Funnel Tracking

---

## Kiến trúc Luồng Dữ Liệu Đặt Tiệc & Chia Đơn Xoay Vòng (Round-Robin)

```mermaid
flowchart LR
  A["Khách điền Form trên Web\n(Tích đồng ý CSBM 91/2025)"] --> B["Lớp chống Spam 1 (Trình duyệt)\nHoneypot + Cooldown 45s"]
  B --> C["Google Apps Script Web App\n(doPost Serverless)"]
  C --> D["Lớp chống Spam 2 (CacheService)\nChặn trùng SĐT 90s + Check 10 số VN"]
  D --> E["Chia đơn xoay vòng (Round-Robin)\nĐọc tab Danh_Sach_Sale (CO/KHONG)"]
  E --> F["Ghi vào Google Sheet (Restricted)\nChuẩn hóa ngày new Date() dd/MM/yyyy"]
  E --> G["Gửi Email đích danh cho Sale nhận đơn\n(+ CC Email Quản lý giám sát)"]
  E --> H["Bắn tin tức thì vào Group Telegram\n(Tuỳ chọn thêm)"]
```

---

## Hướng Dẫn Cài Đặt & Vận Hành Google Sheet Chia Đơn Xoay Vòng Nhiều Sale

Toàn bộ mã nguồn Apps Script chuẩn (v2.2) nằm tại: [`docs/google-apps-script-lead.gs`](./docs/google-apps-script-lead.gs).

### Bước 1 — Dán mã Apps Script v2.2 vào Google Sheet
1. Mở file Google Sheet quản lý đơn của nhà hàng → trên thanh menu chọn **Tiện ích mở rộng (Extensions) → Apps Script**.
2. Xóa toàn bộ mã cũ trong `Mã.gs` (`Code.gs`), copy toàn bộ nội dung từ file [`docs/google-apps-script-lead.gs`](./docs/google-apps-script-lead.gs) dán vào.
3. Kiểm tra các hằng số cấu hình ở đầu file:
   - `SPREADSHEET_ID`: ID của file Google Sheet (đã gắn sẵn).
   - `MANAGER_CC_EMAIL`: Điền email Quản lý nếu muốn Quản lý luôn nhận bản sao (`CC`) giám sát mọi đơn mới (để `''` nếu chưa cần).
   - `TELEGRAM_BOT_TOKEN` & `TELEGRAM_CHAT_ID`: *(Tùy chọn)* Điền nếu muốn bắn thêm tin nhắn tức thì vào nhóm Telegram chung của đội Sale.
4. Bấm **`Ctrl + S`** để lưu dự án Apps Script.

---

### Bước 2 — Chạy hàm khởi tạo bảng Sale & chuẩn hóa Sheet *(chỉ chạy 1 lần)*
1. Trên thanh công cụ phía trên của Apps Script (cạnh nút **Chạy / Run**), bấm vào menu thả xuống chọn hàm **`chuanHoaSheetVaTaoBangSale`**.
2. Bấm **Chạy (Run)**.
   - *Lưu ý cấp quyền lần đầu:* Bấm **Xem lại quyền (Review permissions)** → Chọn tài khoản Google → **Nâng cao (Advanced)** → **Đi tới dự án (Go to ...)** → **Cho phép (Allow)**.
3. Sau khi hàm chạy xong, quay lại file Google Sheet sẽ tự động có **4 thay đổi**:
   - Tên file đổi chuẩn thành: **`Lưu Gia Palace – Leads đặt tiệc`**.
   - Tự động tạo tab **`Danh_Sach_Sale`** để nhà hàng tự quản lý danh sách nhân viên trực ca.
   - Tự động tạo tab **`Test_Logs`** và chuyển các dòng test kỹ thuật (`TEST-01`...) sang tab riêng, giữ tab `Leads` chỉ chứa khách thật.
   - Toàn bộ cột **Thời gian gửi** và **Ngày dự kiến** được chuẩn hóa đồng nhất về định dạng `dd/MM/yyyy`.

---

### Bước 3 — Quản lý danh sách Sale trực ca ngay trên tab `Danh_Sach_Sale` *(không cần sửa code)*

Mở tab **`Danh_Sach_Sale`** ở đáy Google Sheet và điền danh sách nhân viên tư vấn của nhà hàng:

| Tên Sale phụ trách | Email nhận thông báo đơn | Đang trực ca (CO / KHONG) | Ghi chú ca trực |
| --- | --- | --- | --- |
| `Sale Hương` | `huong.sale@gmail.com` | `CO` | `Ca chính (09h00 - 22h30)` |
| `Sale Thảo` | `thao.sale@gmail.com` | `CO` | `Ca chính (09h00 - 22h30)` |
| `Sale Minh` | `minh.sale@gmail.com` | `KHONG` | `Đang nghỉ phép` |

**Cơ chế hoạt động thông minh:**
- Hệ thống dùng `LockService` + `PropertiesService` chia đơn xoay vòng công bằng cho những Sale đang để trạng thái **`CO`**:
  - Khách thứ 1 đặt bàn → Cột N (`Trạng thái Sale`) trên tab `Leads` tự ghi **`Mới chờ gọi (Sale Hương)`** và gửi Email thẳng tới `huong.sale@gmail.com` (+ `CC` Quản lý).
  - Khách thứ 2 đặt bàn → Tự nhảy sang **`Mới chờ gọi (Sale Thảo)`** và gửi Email thẳng tới `thao.sale@gmail.com`.
  - Khách thứ 3 đặt bàn → Quay vòng lại `Sale Hương`...
- **Khi nhân sự nghỉ phép hoặc đổi ca:** Quản lý nhà hàng chỉ cần đổi `CO` → `KHONG` (hoặc thêm dòng Sale mới) ngay trên tab `Danh_Sach_Sale` của Google Sheet mà **không cần đụng vào bất kỳ dòng code nào**.
- **Kiểm tra thử gửi mail ngay:** Trong cửa sổ Apps Script, chọn hàm **`testChiaDonXoayVong`** → bấm **Chạy (Run)** 2 lần liên tiếp để kiểm tra hộp thư của `Sale 01` và `Sale 02`.

---

### Bước 4 — Cập nhật phiên bản Web App *(giữ nguyên URL trên Vercel)*
1. Góc trên phải cửa sổ Apps Script bấm **Triển khai (Deploy) → Quản lý bản triển khai (Manage deployments)**.
2. Bấm biểu tượng **Cây bút (Chỉnh sửa / Edit)**.
3. Tại mục **Phiên bản (Version)** → chọn **Phiên bản mới (New version)** *(Quyền thực thi: **Tôi / Me**; Ai có quyền truy cập Web App: **Bất kỳ ai / Anyone**)*.
4. Bấm **Triển khai (Deploy)**.
   *(Thao tác này giữ nguyên đường dẫn `/exec` hiện tại nên không cần sửa lại biến `VITE_LEAD_WEBHOOK_URL` trên Vercel).*

---

### Bước 5 — Thiết lập Tuân thủ Luật BVDLCN `91/2025/QH15` & Bàn giao cho Nhà hàng

1. **Tự động dọn dữ liệu quá hạn 12 tháng (365 ngày):**
   - Trong Apps Script, mở mục **Kích hoạt (Triggers — biểu tượng đồng hồ bên trái) → + Thêm trình kích hoạt (Add Trigger)**:
   - Chọn hàm cần chạy: **`donDuLieuQuaHan12Thang`**
   - Nguồn sự kiện: **Theo thời gian (Time-driven)** → Loại: **Bộ hẹn giờ theo tháng (Monthly timer)** → **Lưu**.
2. **Khóa quyền truy cập file Google Sheet về `Hạn chế (Restricted)`:**
   - Trên Google Sheet bấm nút **Chia sẻ (Share)** góc trên phải → Đổi từ *"Bất kỳ ai có đường liên kết"* sang **Hạn chế (Restricted)**.
   - Chỉ thêm email đích danh của Quản lý nhà hàng, các bạn Sale (và giám khảo/mentor trong thời gian chấm bài).
   - *Lưu ý:* Apps Script chạy dưới quyền chủ sở hữu script nên khi khóa file Sheet về `Restricted`, **form trên website vẫn ghi dữ liệu vào Sheet bình thường 100%** trong khi người lạ có link Sheet hoàn toàn không thể mở xem.
3. **Bàn giao quyền sở hữu (Transfer Ownership):**
   - Khi bàn giao chính thức cho Lưu Gia Palace: Vào **Chia sẻ (Share)** → thêm tài khoản Google của nhà hàng → bấm mũi tên cạnh tên nhà hàng chọn **Chuyển quyền sở hữu (Transfer ownership)**.

---

## Bật Google Analytics 4 (Theo dõi 4 Sự kiện Phễu Chuyển Đổi)

Mã nguồn đã tích hợp sẵn bộ đo lường 4 sự kiện GA4 tại [`frontend/src/utils/analytics.ts`](./frontend/src/utils/analytics.ts):

1. `view_room_detail` — Khách mở xem chi tiết thông số & ảnh một phòng tiệc.
2. `select_decor_concept` — Khách bấm chọn một mẫu Decor 0đ đính kèm vào đơn.
3. `click_contact_channel` — Khách bấm nút Chat Zalo hoặc Gọi Hotline.
4. `generate_lead` — Khách gửi yêu cầu giữ lịch đặt tiệc thành công.

**Cách kích hoạt:** Thêm biến môi trường `VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX` trong **Vercel → Project Settings → Environment Variables** và bấm **Redeploy**.

---

## Chạy Dự Án Trên Máy Cá Nhân (Local Development)

```bash
cd frontend
cp .env.example .env
# Điền VITE_LEAD_WEBHOOK_URL vào file .env
npm install
npm run dev
```

Kiểm tra chất lượng mã nguồn & bản build Production:

```bash
cd frontend
npx oxlint src
npm run build
```
