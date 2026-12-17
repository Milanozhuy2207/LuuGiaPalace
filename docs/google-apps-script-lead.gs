/**
 * GOOGLE APPS SCRIPT MASTER (v2.1) — LƯU GIA PALACE
 * Dùng chung cho CẢ 2 BẢN:
 *  - Bản Web độc lập (https://luu-gia-palace.vercel.app) — chuẩn vòng chấm Mentor Tony Phong
 *  - Bản Fullstack CRM (/admin/inquiries) — đồng bộ 2 chiều ngay cả khi khóa Sheet ở chế độ Restricted
 *
 * Tính năng tích hợp:
 *  1) Báo tin tức thì cho Sale trực ca qua Telegram Bot VÀ/HOẶC Email (MailApp)
 *  2) Chống spam máy chủ (Honeypot + CacheService chặn gửi trùng SĐT trong 90 giây + kiểm tra SĐT 10 số)
 *  3) Ghi ngày giờ bằng new Date() + ép NumberFormat('dd/MM/yyyy') đồng nhất 100%
 *  4) Hỗ trợ đồng bộ 2 chiều với Web Admin (doGet?action=list & action='admin_sync' cập nhật cột Trạng thái Sale)
 *  5) Hàm 1-click chuanHoaSheetVaTachDongTest() & hàm tự dọn dữ liệu 12 tháng donDuLieuQuaHan12Thang()
 */

const SPREADSHEET_ID = '1h_aAWviNM9z8pwvaTxMwalE-08T1MRrS3SXUKD3BzRY'
const SHEET_NAME = 'Leads'
const TEST_SHEET_NAME = 'Test_Logs'

// [TÙY CHỌN 1] Báo tin tức thì qua Telegram nhóm Sale (điền Bot Token & Chat ID)
const TELEGRAM_BOT_TOKEN = '' // VD: '123456789:AAHxxxxxxxxxxxxxxxxxxxxxxxx'
const TELEGRAM_CHAT_ID = ''   // VD: '-1001234567890'

// [TÙY CHỌN 2] Báo Email tức thì tới Gmail Sale trực ca (chạy ngay không cần tạo Bot)
const SALE_NOTIFY_EMAIL = ''  // VD: 'email-cua-ban@gmail.com'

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
      return jsonResponse({ ok: true, service: 'LuuGiaPalace Master Script v2.1' })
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

    // 2. Nếu là đồng bộ cập nhật trạng thái từ trang Admin Fullstack -> tìm đúng dòng leadId để cập nhật tại chỗ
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

    // 4. Chống spam gửi lặp cùng 1 SĐT trong 90 giây (chỉ áp dụng cho khách ngoài web, không chặn Sale nội bộ)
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

    const submittedDateObj = new Date()
    const expectedDateVal = parseExpectedDate_(data.expectedDate)
    const saleStatusText = data.saleStatusText || 'Mới tiếp nhận'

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

    // 5. Báo tin tức thì qua Telegram nhóm Sale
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

    // 6. Báo Email tức thì tới Gmail Sale trực ca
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

    return jsonResponse({ ok: true, mode: 'inserted', id: data.leadId, rowNumber: newRow })
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) })
  }
}

/**
 * BẤM CHẠY (RUN) HÀM NÀY ĐÚNG 1 LẦN TRONG APPS SCRIPT:
 * 1) Đổi tên file Sheet từ "Data" -> "Lưu Gia Palace – Leads đặt tiệc"
 * 2) Chuyển dòng TEST-01 sang tab "Test_Logs" riêng
 * 3) Chuẩn hóa toàn bộ ngày giờ cũ (2026-12-16 -> 16/12/2026) đồng nhất 100%
 */
function chuanHoaSheetVaTachDongTest() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID)
  ss.rename('Lưu Gia Palace – Leads đặt tiệc')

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
