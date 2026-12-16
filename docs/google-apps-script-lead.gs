/**
 * Google Apps Script — Nhận Lead Đặt Tiệc Lưu Gia Palace
 * 1) Ghi toàn bộ thông tin đặt tiệc vào Google Sheet
 * 2) Gửi thông báo tức thì tới Telegram nhóm Sale (tùy chọn)
 *
 * Cách triển khai: xem file docs/HUONG_DAN_NOI_GOOGLE_SHEET_TELEGRAM.md
 */

const SPREADSHEET_ID = '1h_aAWviNM9z8pwvaTxMwalE-08T1MRrS3SXUKD3BzRY'
const SHEET_NAME = 'Leads'
// Điền thông tin Telegram Bot (để trống nếu chỉ muốn lưu Google Sheet)
const TELEGRAM_BOT_TOKEN = '' // VD: 123456789:AAHxxxxxxxxxxxxxxxxxxxxxxxx
const TELEGRAM_CHAT_ID = ''   // VD: -1001234567890

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}'
    const data = JSON.parse(raw)

    if (!data.phone || !data.consentAccepted) {
      return jsonResponse({ ok: false, error: 'Thiếu số điện thoại hoặc xác nhận đồng ý liên hệ.' })
    }

    const ss =
      SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SPREADSHEET_ID)
    let sheet = ss.getSheetByName(SHEET_NAME)
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME)
      sheet.appendRow([
        'Thời gian gửi',
        'Mã yêu cầu',
        'Họ tên khách',
        'Số điện thoại',
        'Loại tiệc',
        'Quy mô / Số bàn',
        'Phòng quan tâm',
        'Tầng',
        'Ngày dự kiến',
        'Khung giờ',
        'Ghi chú & Mẫu Decor',
        'Nguồn form',
        'Đồng ý CSBM',
        'Trạng thái Sale',
      ])
      sheet.getRange(1, 1, 1, 14).setFontWeight('bold')
    }

    const nowVn = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss')

    sheet.appendRow([
      nowVn,
      data.leadId || '',
      data.customerName || '',
      "'" + String(data.phone || '').trim(),
      data.eventType || '',
      String(data.guestCountLabel || '').replace(/~\s*/g, '').trim(),
      data.roomCode || '',
      data.roomFloorLabel || '',
      data.expectedDate || '',
      data.timeSlot || '',
      [data.promoNote, data.note].filter(Boolean).join(' | '),
      data.source || 'Website',
      data.consentAccepted ? 'Đã đồng ý (' + (data.consentPolicyVersion || '2026-01') + ')' : 'Chưa đồng ý',
      'Mới',
    ])

    if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
      sendTelegramAlert(nowVn, data)
    }

    return jsonResponse({ ok: true, id: data.leadId || nowVn })
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) })
  }
}

function sendTelegramAlert(timeStr, data) {
  const lines = [
    '🎉 *YÊU CẦU ĐẶT TIỆC MỚI — LƯU GIA PALACE*',
    '• Mã: `' + (data.leadId || 'N/A') + '` (' + timeStr + ')',
    '• Khách hàng: *' + (data.customerName || 'Chưa nhập') + '*',
    '• SĐT / Zalo: `' + (data.phone || '') + '`',
    '• Loại tiệc: ' + (data.eventType || ''),
    '• Quy mô: ' + (data.guestCountLabel || 'Chưa rõ'),
    '• Không gian: ' + (data.roomCode || 'Tư vấn') + ' (' + (data.roomFloorLabel || '') + ')',
    '• Thời gian: ' + (data.expectedDate || '') + ' lúc ' + (data.timeSlot || ''),
    data.note ? '• Ghi chú: ' + data.note : '',
    '• Nguồn: ' + (data.source || 'Website'),
  ].filter(Boolean)

  UrlFetchApp.fetch('https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/sendMessage', {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: lines.join('\n'),
      parse_mode: 'Markdown',
    }),
    muteHttpExceptions: true,
  })
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  )
}
