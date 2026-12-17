/**
 * Google Apps Script v2 — Tiếp nhận Lead Đặt Tiệc Lưu Gia Palace (Bản Hoàn Thiện Vòng Chấm & Bàn Giao)
 *
 * Đã tích hợp đầy đủ góp ý của Mentor Tony Phong:
 * 1) Báo tin tức thì cho Sale trực ca qua Telegram Bot VÀ/HOẶC Email (MailApp) ngay khi có dòng mới
 * 2) Chống spam phía máy chủ bằng CacheService (chặn trùng SĐT trong 90 giây + chặn bot honeypot + kiểm tra SĐT 10 số)
 * 3) Ghi ngày giờ bằng đối tượng new Date() chuẩn + ép NumberFormat('dd/MM/yyyy') đồng nhất toàn cột
 * 4) Kèm hàm tiện ích 1-click:
 *    - chuanHoaSheetVaTachDongTest(): Đổi tên file thành "Lưu Gia Palace – Leads đặt tiệc", chuyển dòng TEST sang tab Test_Logs, chuẩn hóa ngày cũ
 *    - donDuLieuQuaHan12Thang(): Tự động xóa dữ liệu quá 12 tháng theo Luật BVDLCN 91/2025/QH15 (gắn Trigger chạy hằng tháng)
 */

const SPREADSHEET_ID = '1h_aAWviNM9z8pwvaTxMwalE-08T1MRrS3SXUKD3BzRY'
const SHEET_NAME = 'Leads'
const TEST_SHEET_NAME = 'Test_Logs'

// Kênh 1: Báo tin tức thì qua Telegram nhóm Sale (điền Bot Token & Chat ID)
const TELEGRAM_BOT_TOKEN = '' // VD: '123456789:AAHxxxxxxxxxxxxxxxxxxxxxxxx'
const TELEGRAM_CHAT_ID = ''   // VD: '-1001234567890'

// Kênh 2: Báo Email tức thì cho Sale trực ca (hoạt động ngay trên Gmail không cần cấu hình token ngoài)
const SALE_NOTIFY_EMAIL = ''  // VD: 'sale.luugiapalace@gmail.com' (có thể điền nhiều email cách nhau dấu phẩy)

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
]

function parseExpectedDate_(raw) {
  const s = String(raw || '').trim()
  // Dạng dd/MM/yyyy
  let m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (m) {
    return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]))
  }
  // Dạng yyyy-MM-dd
  m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)
  if (m) {
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  }
  return s || ''
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}'
    const data = JSON.parse(raw)

    // 1. Chặn bot tự động qua Honeypot
    if (data.hp && String(data.hp).trim() !== '') {
      return jsonResponse({ ok: false, error: 'Yêu cầu bị từ chối bởi bộ lọc chống spam.' })
    }

    // 2. Kiểm tra trường bắt buộc & định dạng SĐT Việt Nam 10 số
    const cleanPhone = String(data.phone || '').replace(/[\s.-]/g, '')
    if (!/^0[35789]\d{8}$/.test(cleanPhone)) {
      return jsonResponse({
        ok: false,
        error: 'Số điện thoại chưa đúng định dạng di động Việt Nam (10 số).',
      })
    }
    if (data.consentAccepted !== true) {
      return jsonResponse({
        ok: false,
        error: 'Vui lòng xác nhận đồng ý Chính sách bảo mật trước khi gửi.',
      })
    }

    // 3. Chống spam gửi liên tục cùng 1 số điện thoại trong 90 giây bằng CacheService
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

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID)
    const isTestRow = String(data.leadId || '').toUpperCase().indexOf('TEST') === 0
    const targetTabName = isTestRow ? TEST_SHEET_NAME : SHEET_NAME

    let sheet = ss.getSheetByName(targetTabName)
    if (!sheet) {
      sheet = ss.insertSheet(targetTabName)
      sheet.appendRow(HEADERS)
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold')
    }

    const submittedDateObj = new Date()
    const expectedDateVal = parseExpectedDate_(data.expectedDate)
    const cleanGuests = String(data.guestCountLabel || '').replace(/~\s*/g, '').trim()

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
      'Mới tiếp nhận',
    ])

    // Định dạng ngày giờ đồng nhất cho dòng vừa ghi (tránh lệch 2026-12-16 vs 16/12/2026)
    const lastRow = sheet.getLastRow()
    sheet.getRange(lastRow, 1).setNumberFormat('dd/MM/yyyy HH:mm:ss')
    if (expectedDateVal instanceof Date) {
      sheet.getRange(lastRow, 9).setNumberFormat('dd/MM/yyyy')
    }

    const expectedDateStr =
      expectedDateVal instanceof Date
        ? Utilities.formatDate(expectedDateVal, 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy')
        : String(expectedDateVal)

    // 4. Báo tin tức thì qua Telegram nhóm Sale (nếu đã điền token)
    if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID && !isTestRow) {
      const msg = [
        '🔔 *KHÁCH ĐẶT TIỆC MỚI — LƯU GIA PALACE*',
        '• Mã yêu cầu: `' + (data.leadId || 'N/A') + '`',
        '• Khách hàng: *' + (data.customerName || '') + '*',
        '• SĐT / Zalo: `' + cleanPhone + '`',
        '• Loại tiệc: ' + (data.eventType || '') + ' (' + cleanGuests + ')',
        '• Phòng quan tâm: *' + (data.roomCode || '') + '* (' + (data.roomFloorLabel || '') + ')',
        '• Ngày dự kiến: *' + expectedDateStr + '* — ' + (data.timeSlot || ''),
        '• Ghi chú: ' + (data.note || 'Không có'),
        '• Nguồn: ' + (data.source || 'Website'),
      ].join('\n')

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

    // 5. Báo Email tức thì tới hộp thư Sale trực ca (nếu đã điền SALE_NOTIFY_EMAIL)
    if (SALE_NOTIFY_EMAIL && !isTestRow) {
      MailApp.sendEmail({
        to: SALE_NOTIFY_EMAIL,
        subject: '[Lưu Gia Palace] Khách đặt tiệc mới #' + (data.leadId || '') + ' - ' + cleanPhone,
        body: [
          'Có khách hàng mới vừa gửi yêu cầu giữ lịch trên website Lưu Gia Palace:',
          '- Mã yêu cầu: ' + (data.leadId || ''),
          '- Họ tên: ' + (data.customerName || ''),
          '- SĐT / Zalo: ' + cleanPhone,
          '- Loại tiệc: ' + (data.eventType || '') + ' (' + cleanGuests + ')',
          '- Phòng quan tâm: ' + (data.roomCode || '') + ' (' + (data.roomFloorLabel || '') + ')',
          '- Ngày dự kiến: ' + expectedDateStr + ' (' + (data.timeSlot || '') + ')',
          '- Ghi chú: ' + (data.note || 'Không có'),
          '- Mở bảng quản lý: https://docs.google.com/spreadsheets/d/' + SPREADSHEET_ID + '/edit',
        ].join('\n'),
      })
    }

    return jsonResponse({ ok: true, id: data.leadId })
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) })
  }
}

/**
 * CHẠY 1 LẦN TRƯỚC VÒNG CHẤM:
 * 1) Đổi tên file Sheet từ "Data" -> "Lưu Gia Palace – Leads đặt tiệc"
 * 2) Tách các dòng TEST-01 sang tab "Test_Logs" riêng
 * 3) Chuẩn hóa toàn bộ cột Ngày gửi & Ngày dự kiến về cùng định dạng dd/MM/yyyy
 */
function chuanHoaSheetVaTachDongTest() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID)
  ss.rename('Lưu Gia Palace – Leads đặt tiệc')

  const leadSheet = ss.getSheetByName(SHEET_NAME)
  if (!leadSheet) return

  leadSheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold')

  let testSheet = ss.getSheetByName(TEST_SHEET_NAME)
  if (!testSheet) {
    testSheet = ss.insertSheet(TEST_SHEET_NAME)
    testSheet.appendRow(HEADERS)
    testSheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold')
  }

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
 * GẮN TRIGGER CHẠY ĐỊNH KỲ HẰNG THÁNG:
 * Tự động xóa các dòng dữ liệu đã quá hạn lưu trữ 12 tháng (365 ngày)
 * đúng cam kết tại Mục 3 Chính sách bảo mật (Luật BVDLCN 91/2025/QH15).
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
