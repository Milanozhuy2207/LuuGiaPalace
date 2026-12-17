/**
 * GOOGLE APPS SCRIPT MASTER (v2.2) — LƯU GIA PALACE
 * Tích hợp Chia đơn xoay vòng tự động (Round-Robin) cho nhiều Sale + Quản lý trực tiếp trên tab "Danh_Sach_Sale"
 *
 * Dùng chung cho CẢ 2 BẢN:
 *  - Bản Web độc lập (https://luu-gia-palace.vercel.app) — chuẩn vòng chấm Mentor Tony Phong
 *  - Bản Fullstack CRM (/admin/inquiries) — đồng bộ 2 chiều ngay cả khi khóa Sheet ở chế độ Restricted
 *
 * Tính năng nổi bật:
 *  1) CHIA ĐƠN XOAY VÒNG (ROUND-ROBIN): Đơn 1 -> Sale 1, Đơn 2 -> Sale 2... + CC Email Quản lý
 *     Nhà hàng tự thêm/bớt Sale hoặc bật/tắt ca trực (CO / KHONG) ngay trên tab "Danh_Sach_Sale" không cần sửa code!
 *  2) Báo tin tức thì qua Email riêng từng Sale (MailApp) VÀ/HOẶC Group Telegram
 *  3) Chống spam máy chủ (Honeypot + CacheService chặn gửi trùng SĐT trong 90 giây + kiểm tra SĐT 10 số)
 *  4) Ghi ngày giờ bằng new Date() + ép NumberFormat('dd/MM/yyyy') đồng nhất 100%
 *  5) Hàm 1-click chuanHoaSheetVaTaoBangSale() & hàm tự dọn dữ liệu 12 tháng donDuLieuQuaHan12Thang()
 */

const SPREADSHEET_ID = '1h_aAWviNM9z8pwvaTxMwalE-08T1MRrS3SXUKD3BzRY'
const SHEET_NAME = 'Leads'
const SALE_SHEET_NAME = 'Danh_Sach_Sale'
const TEST_SHEET_NAME = 'Test_Logs'

// ============================================================================
// CẤU HÌNH NHANH (Hoặc sửa trực tiếp trên tab "Danh_Sach_Sale" của Google Sheet!)
// ============================================================================

// Email Quản lý (luôn nhận bản sao CC của mọi đơn để giám sát; để trống '' nếu chưa cần)
const MANAGER_CC_EMAIL = '' // VD: 'quanly.luugiapalace@gmail.com'

// Danh sách Sale mặc định (sẽ tự động tạo ra tab "Danh_Sach_Sale" trên Google Sheet khi chạy hàm chuẩn hóa)
const DEFAULT_SALE_ROSTER = [
  { name: 'Sale 01', email: '', active: 'CO', shiftNote: 'Ca chính (09h00 - 22h30)' },
  { name: 'Sale 02', email: '', active: 'CO', shiftNote: 'Ca chính (09h00 - 22h30)' },
]

// [TÙY CHỌN THÊM] Báo tin tức thì vào Group Telegram chung của đội Sale
const TELEGRAM_BOT_TOKEN = '' // VD: '123456789:AAHxxxxxxxxxxxxxxxxxxxxxxxx'
const TELEGRAM_CHAT_ID = ''   // VD: '-1001234567890'

// ============================================================================

const HEADERS = [
  'Thời gian gửi',
  'Mã yêu cầu',
  'Họ tên khách',
  'Số điện thoại',
  'Loại tiệc',
  'Số lượng khách',
  'Phòng quan tâm',
  'Tầng',
  'Ngày dự kiến',
  'Khung giờ',
  'Ghi chú & Mẫu Decor',
  'Nguồn form',
  'Đồng ý CSBM',
  'Trạng thái Sale',
  'Sale được giao',
]

const SALE_HEADERS = [
  'Tên Sale phụ trách',
  'Email nhận thông báo đơn',
  'Đang trực ca (CO / KHONG)',
  'Ghi chú ca trực',
]

function getOrCreateSheet_(tabName) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID)
  let sheet = ss.getSheetByName(tabName)
  if (!sheet) {
    sheet = ss.insertSheet(tabName)
    sheet.appendRow(HEADERS)
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold')
  }
  return sheet
}

function getOrCreateSaleRosterSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID)
  let sheet = ss.getSheetByName(SALE_SHEET_NAME)
  if (!sheet) {
    sheet = ss.insertSheet(SALE_SHEET_NAME)
    sheet.appendRow(SALE_HEADERS)
    sheet.getRange(1, 1, 1, SALE_HEADERS.length).setFontWeight('bold')
    for (let i = 0; i < DEFAULT_SALE_ROSTER.length; i++) {
      const s = DEFAULT_SALE_ROSTER[i]
      sheet.appendRow([s.name, s.email, s.active, s.shiftNote])
    }
  }
  return sheet
}

/**
 * Đọc danh sách Sale đang bật "CO" từ tab Danh_Sach_Sale và chọn người kế tiếp theo vòng tròn (Round-Robin)
 */
function assignNextSaleRoundRobin_() {
  const saleSheet = getOrCreateSaleRosterSheet_()
  const lastRow = saleSheet.getLastRow()
  const activeSales = []

  if (lastRow >= 2) {
    const rows = saleSheet.getRange(2, 1, lastRow - 1, 4).getDisplayValues()
    for (let i = 0; i < rows.length; i++) {
      const name = String(rows[i][0] || '').trim()
      const email = String(rows[i][1] || '').trim()
      const activeFlag = String(rows[i][2] || 'CO').trim().toUpperCase()
      if (!name) continue
      if (activeFlag === 'CO' || activeFlag === 'CÓ' || activeFlag === 'YES' || activeFlag === 'TRUE' || activeFlag === '1') {
        activeSales.push({ name: name, email: email })
      }
    }
  }

  // Fallback nếu bảng trống
  if (activeSales.length === 0) {
    for (let i = 0; i < DEFAULT_SALE_ROSTER.length; i++) {
      const d = DEFAULT_SALE_ROSTER[i]
      if (d.active === 'CO') {
        activeSales.push({ name: d.name, email: d.email })
      }
    }
  }

  if (activeSales.length === 0) {
    return { name: '', email: '' }
  }

  // Dùng LockService + PropertiesService để xoay vòng chính xác không trùng kể cả khi 2 khách bấm cùng lúc
  const lock = LockService.getScriptLock()
  let nextIdx = 0
  try {
    lock.waitLock(5000)
    const props = PropertiesService.getScriptProperties()
    const lastIdx = Number(props.getProperty('RR_LAST_SALE_INDEX') || '-1')
    nextIdx = (lastIdx + 1) % activeSales.length
    props.setProperty('RR_LAST_SALE_INDEX', String(nextIdx))
  } catch (_e) {
    nextIdx = 0
  } finally {
    try {
      lock.releaseLock()
    } catch (_e2) {
      // ignore
    }
  }

  return activeSales[nextIdx]
}

function parseExpectedDate_(raw) {
  const s = String(raw || '').trim()
  let m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (m) return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]))
  m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)
  if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  return s || ''
}

// Hỗ trợ Backend Fullstack đọc danh sách đơn ngay cả khi Sheet đã khóa về Restricted
function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) || 'list'
    if (action !== 'list') {
      return jsonResponse({ ok: true, service: 'LuuGiaPalace Master Script v2.2 (Round-Robin)' })
    }
    const sheet = getOrCreateSheet_(SHEET_NAME)
    const values = sheet.getDataRange().getDisplayValues()
    if (values.length <= 1) return jsonResponse({ ok: true, rows: [] })

    const rows = []
    for (let i = 1; i < values.length; i++) {
      const r = values[i]
      if (!r[1] && !r[3]) continue
      rows.push({
        rowNumber: i + 1,
        submittedAt: r[0] || '',
        leadId: r[1] || '',
        customerName: r[2] || '',
        phone: String(r[3] || '').replace(/^'+/, '').trim(),
        eventType: r[4] || '',
        guestCountLabel: r[5] || '',
        roomCode: r[6] || '',
        roomFloorLabel: r[7] || '',
        expectedDate: r[8] || '',
        timeSlot: r[9] || '',
        note: r[10] || '',
        source: r[11] || '',
        consentLabel: r[12] || '',
        saleStatusText: r[13] || '',
      })
    }
    return jsonResponse({ ok: true, rows: rows })
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) })
  }
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}'
    const data = JSON.parse(raw)
    const action = data.action || 'create'

    if (action === 'list') {
      return doGet({ parameter: { action: 'list' } })
    }

    // 1. Chặn bot tự động qua Honeypot
    if (data.hp && String(data.hp).trim() !== '') {
      return jsonResponse({ ok: false, error: 'Yêu cầu bị từ chối bởi bộ lọc chống spam.' })
    }

    const cleanPhone = String(data.phone || '').replace(/[\s.-]/g, '')
    const cleanGuests = String(data.guestCountLabel || '').replace(/~\s*/g, '').trim()
    const isAdminSync = action === 'admin_sync'

    // 2. Nếu là đồng bộ cập nhật trạng thái từ trang Admin Fullstack -> cập nhật tại chỗ theo leadId
    if (isAdminSync && data.leadId) {
      const sheet = getOrCreateSheet_(SHEET_NAME)
      const lastRow = sheet.getLastRow()
      if (lastRow >= 2) {
        const idCol = sheet.getRange(2, 2, lastRow - 1, 1).getDisplayValues()
        for (let i = 0; i < idCol.length; i++) {
          if (String(idCol[i][0]).trim() === String(data.leadId).trim()) {
            const rowIdx = i + 2
            if (data.note) sheet.getRange(rowIdx, 11).setValue(data.note)
            if (data.saleStatusText) sheet.getRange(rowIdx, 14).setValue(data.saleStatusText)
            return jsonResponse({ ok: true, mode: 'updated', id: data.leadId, rowNumber: rowIdx })
          }
        }
      }
    }

    // 3. Kiểm tra SĐT Việt Nam 10 số & xác nhận đồng ý Chính sách bảo mật
    if (!/^0[35789]\d{8}$/.test(cleanPhone)) {
      return jsonResponse({
        ok: false,
        error: 'Số điện thoại chưa đúng định dạng di động Việt Nam (10 số).',
      })
    }
    if (data.consentAccepted !== true && !isAdminSync) {
      return jsonResponse({
        ok: false,
        error: 'Vui lòng xác nhận đồng ý Chính sách bảo mật trước khi gửi.',
      })
    }

    // 4. Chống spam gửi lặp cùng 1 SĐT trong 90 giây
    if (!isAdminSync) {
      const cache = CacheService.getScriptCache()
      const phoneKey = 'rl_phone_' + cleanPhone
      if (cache.get(phoneKey)) {
        return jsonResponse({
          ok: false,
          error:
            'Số điện thoại ' +
            cleanPhone +
            ' vừa gửi yêu cầu giữ lịch. Vui lòng đợi 90 giây hoặc gọi trực tiếp Hotline 038 983 9719.',
        })
      }
      cache.put(phoneKey, '1', 90)
    }

    const isTestRow = String(data.leadId || '').toUpperCase().indexOf('TEST') === 0
    const sheet = getOrCreateSheet_(isTestRow ? TEST_SHEET_NAME : SHEET_NAME)

    // 5. Chia đơn xoay vòng tự động (Round-Robin) cho Sale đang trực ca
    // Giữ cột N là "Mới" để tương thích 100% với Dropdown chip sẵn có trên Google Sheet, ghi tên Sale vào cột O
    const assignedSale = !isTestRow ? assignNextSaleRoundRobin_() : { name: '', email: '' }
    const saleStatusText = data.saleStatusText || 'Mới'

    const submittedDateObj = new Date()
    const expectedDateVal = parseExpectedDate_(data.expectedDate)

    sheet.appendRow([
      submittedDateObj,
      data.leadId || '',
      String(data.customerName || '').trim(),
      "'" + cleanPhone,
      data.eventType || '',
      cleanGuests,
      data.roomCode || '',
      data.roomFloorLabel || '',
      expectedDateVal,
      data.timeSlot || '',
      (data.promoNote ? '[' + data.promoNote + '] ' : '') + (data.note || ''),
      data.source || 'Website',
      'Đã đồng ý (' + (data.consentPolicyVersion || '2026-01') + ')',
      saleStatusText,
      assignedSale.name || '',
    ])

    const newRow = sheet.getLastRow()
    sheet.getRange(newRow, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss')
    if (expectedDateVal instanceof Date) {
      sheet.getRange(newRow, 9).setNumberFormat('dd/MM/yyyy')
    }

    const expectedDateStr =
      expectedDateVal instanceof Date
        ? Utilities.formatDate(expectedDateVal, 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy')
        : String(expectedDateVal)

    // 6. Gửi Email chỉ định đích danh cho Sale vừa được chia đơn (+ CC Quản lý nếu có)
    const recipientEmail = assignedSale.email || MANAGER_CC_EMAIL
    if (recipientEmail && !isTestRow) {
      const mailOpts = {
        to: recipientEmail,
        subject:
          '[Lưu Gia Palace' +
          (assignedSale.name ? ' - Giao ' + assignedSale.name : '') +
          '] Khách đặt tiệc mới #' +
          (data.leadId || '') +
          ' (' +
          cleanPhone +
          ')',
        body: [
          'Hệ thống vừa tự động phân công đơn đặt tiệc mới' +
            (assignedSale.name ? ' cho ' + assignedSale.name : '') +
            ':',
          '--------------------------------------------------',
          '- Người phụ trách: ' + (assignedSale.name || 'Bộ phận Sale trực ca'),
          '- Mã yêu cầu: ' + (data.leadId || ''),
          '- Họ tên khách: ' + (data.customerName || ''),
          '- SĐT / Zalo: ' + cleanPhone,
          '- Loại tiệc: ' + (data.eventType || '') + ' (' + cleanGuests + ')',
          '- Phòng quan tâm: ' + (data.roomCode || '') + ' (' + (data.roomFloorLabel || '') + ')',
          '- Ngày dự kiến: ' + expectedDateStr + ' (' + (data.timeSlot || '') + ')',
          '- Ghi chú: ' + (data.note || 'Không có'),
          '--------------------------------------------------',
          'Mở bảng cập nhật trạng thái sau khi gọi khách:',
          'https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID + '/edit',
        ].join('\n'),
      }
      if (MANAGER_CC_EMAIL && recipientEmail !== MANAGER_CC_EMAIL) {
        mailOpts.cc = MANAGER_CC_EMAIL
      }
      MailApp.sendEmail(mailOpts)
    }

    // 7. Báo tin tức thì qua Group Telegram (ghi rõ luôn đơn đã giao cho Sale nào)
    if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID && !isTestRow) {
      const msg = [
        '🔔 *KHÁCH ĐẶT TIỆC MỚI — LƯU GIA PALACE*',
        assignedSale.name ? '👉 *Phân công tự động:* `' + assignedSale.name + '`' : '',
        '• Mã yêu cầu: `' + (data.leadId || 'N/A') + '`',
        '• Khách hàng: *' + (data.customerName || '') + '*',
        '• SĐT / Zalo: `' + cleanPhone + '`',
        '• Loại tiệc: ' + (data.eventType || '') + ' (' + cleanGuests + ')',
        '• Phòng quan tâm: *' + (data.roomCode || '') + '* (' + (data.roomFloorLabel || '') + ')',
        '• Ngày dự kiến: *' + expectedDateStr + '* — ' + (data.timeSlot || ''),
        '• Ghi chú: ' + (data.note || 'Không có'),
      ]
        .filter(Boolean)
        .join('\n')

      UrlFetchApp.fetch('https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/sendMessage', {
        method: 'post',
        contentType: 'application/json',
        payload: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: msg,
          parse_mode: 'Markdown',
        }),
        muteHttpExceptions: true,
      })
    }

    return jsonResponse({
      ok: true,
      mode: 'inserted',
      id: data.leadId,
      assignedSale: assignedSale.name || null,
      rowNumber: newRow,
    })
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) })
  }
}

/**
 * BẤM CHẠY (RUN) HÀM NÀY ĐÚNG 1 LẦN TRONG APPS SCRIPT:
 * 1) Đổi tên file Sheet thành "Lưu Gia Palace – Leads đặt tiệc"
 * 2) Tự động tạo tab "Danh_Sach_Sale" để nhà hàng tự điền Email & bật/tắt ca trực (CO / KHONG) không cần sửa code!
 * 3) Chuyển dòng TEST-01 sang tab "Test_Logs" riêng
 * 4) Chuẩn hóa toàn bộ ngày giờ cũ (2026-12-16 -> 16/12/2026) đồng nhất 100%
 */
function chuanHoaSheetVaTaoBangSale() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID)
  ss.rename('Lưu Gia Palace – Leads đặt tiệc')

  // Tạo sẵn tab Danh_Sach_Sale cho nhà hàng tự quản lý nhân sự trực ca
  getOrCreateSaleRosterSheet_()

  const leadSheet = ss.getSheetByName(SHEET_NAME)
  if (!leadSheet) return

  leadSheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold')
  const testSheet = getOrCreateSheet_(TEST_SHEET_NAME)

  const lastRow = leadSheet.getLastRow()
  for (let r = lastRow; r >= 2; r--) {
    const rowVals = leadSheet.getRange(r, 1, 1, HEADERS.length).getValues()[0]
    const code = String(rowVals[1] || '').toUpperCase()
    const name = String(rowVals[2] || '').toUpperCase()
    if (code.indexOf('TEST') === 0 || name.indexOf('TEST') !== -1) {
      testSheet.appendRow(rowVals)
      leadSheet.deleteRow(r)
    } else {
      const parsedExpected = parseExpectedDate_(rowVals[8])
      if (parsedExpected instanceof Date) {
        leadSheet.getRange(r, 9).setValue(parsedExpected).setNumberFormat('dd/MM/yyyy')
      }
      if (rowVals[0] instanceof Date) {
        leadSheet.getRange(r, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss')
      }
    }
  }
}

/**
 * HÀM TEST NHANH GỬI MAIL CHIA ĐƠN XOAY VÒNG (Chạy thử trong Apps Script sau khi điền Email ở tab Danh_Sach_Sale):
 * Kiểm tra xem hệ thống chia lần lượt Sale 01 -> Sale 02 và bắn mail về đúng hộp thư chưa!
 */
function testChiaDonXoayVong() {
  const sale = assignNextSaleRoundRobin_()
  if (!sale.email) {
    throw new Error(
      'Chưa có địa chỉ Email! Bạn hãy mở tab "Danh_Sach_Sale" trên Google Sheet và điền Gmail thật vào cột B (Email nhận thông báo đơn) trước nhé!',
    )
  }
  MailApp.sendEmail({
    to: sale.email,
    subject: '[TEST Chia đơn xoay vòng] Giao thành công cho ' + sale.name,
    body:
      'Xin chào ' +
      sale.name +
      ',\nHệ thống chia đơn xoay vòng Lưu Gia Palace đã kết nối thành công tới hộp thư của bạn!',
  })
  Logger.log('ĐÃ GỬI EMAIL TEST THÀNH CÔNG TỚI: ' + sale.name + ' (' + sale.email + ')')
}

/**
 * GẮN TRIGGER CHẠY HẰNG THÁNG:
 * Tự động xóa dữ liệu quá hạn 12 tháng (365 ngày) theo Luật BVDLCN 91/2025/QH15
 */
function donDuLieuQuaHan12Thang() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID)
  const sheet = ss.getSheetByName(SHEET_NAME)
  if (!sheet) return

  const cutoffMs = Date.now() - 365 * 24 * 60 * 60 * 1000
  const lastRow = sheet.getLastRow()
  for (let r = lastRow; r >= 2; r--) {
    const submittedVal = sheet.getRange(r, 1).getValue()
    if (submittedVal instanceof Date && submittedVal.getTime() < cutoffMs) {
      sheet.deleteRow(r)
    }
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  )
}
