/**
 * KBSV NextGen 2026 — Lead Registration
 * Script này GẮN với Sheet → dùng getActiveSpreadsheet() → ít quyền hơn
 * 
 * CHỈ CẦN LÀM 1 BƯỚC:
 * → Bấm nút ▶️ Run (chọn function doGet) → Accept permissions → XONG
 */

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheets = ss.getSheets();
    var sheet = null;
    
    for (var i = 0; i < sheets.length; i++) {
      if (sheets[i].getSheetId() === 56723235) {
        sheet = sheets[i];
        break;
      }
    }
    if (!sheet) sheet = sheets[0];
    
    var params = e.parameter;

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp', 'Họ và tên', 'Số điện thoại', 'Email',
        'Trường Đại học', 'Năm học', 'Link Social', 'Lý do tham gia', 'Nguồn'
      ]);
    }

    var yearLabel = params.year || '';
    if (yearLabel === '1') yearLabel = 'Năm 1';
    else if (yearLabel === '2') yearLabel = 'Năm 2';
    else if (yearLabel === '3') yearLabel = 'Năm 3';
    else if (yearLabel === '4') yearLabel = 'Năm 4';
    else if (yearLabel === 'graduated') yearLabel = 'Đã tốt nghiệp';

    sheet.appendRow([
      params.submittedAt || new Date().toISOString(),
      params.fullName || '',
      params.phone || '',
      params.email || '',
      params.university || '',
      yearLabel,
      params.social || '',
      params.motivation || '',
      params.source === 'register-neu' ? 'nextgen.finpeace.cloud/register-neu' : 'nextgen.finpeace.cloud'
    ]);

    // Form /register-neu: ghi thêm 1 dòng đầy đủ vào tab riêng
    if (params.source === 'register-neu') {
      appendRegisterNeu_(ss, params, yearLabel);
    }

    return ContentService
      .createTextOutput(JSON.stringify({status:'ok'}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({status:'error', msg: err.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

var NEU_SHEET_NAME = 'ĐK Kiến tập NEU 16-12';
var NEU_COLUMNS = [
  ['submittedAt','Timestamp'], ['fullName','Họ và tên'], ['dob','Ngày sinh'], ['gender','Giới tính'],
  ['phone','Số điện thoại'], ['email','Email'], ['zalo','Zalo'], ['city','Tỉnh/TP'],
  ['university','Trường'], ['program','Chương trình/Lớp'], ['studentId','Mã SV'], ['major','Chuyên ngành'],
  ['year','Năm học'], ['gradYear','Năm TN dự kiến'], ['english','Tiếng Anh'],
  ['attend','Tham dự 16/12'], ['interests','Quan tâm'], ['experience','KN đầu tư'], ['account','TK chứng khoán'], ['accountNo','Số TK KBSV'],
  ['social','Link MXH'], ['followers','Followers'], ['heardFrom','Biết qua'], ['tshirt','Cỡ áo'],
  ['question','Câu hỏi gửi HO3'], ['note','Ghi chú'], ['consent','Đồng ý dữ liệu'], ['photoConsent','Đồng ý ảnh'],
  ['referralCode','Mã giới thiệu'], ['utm_source','utm_source'], ['utm_medium','utm_medium'], ['utm_campaign','utm_campaign'],
  ['event','Sự kiện']
];

function appendRegisterNeu_(ss, params, yearLabel) {
  var sh = ss.getSheetByName(NEU_SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(NEU_SHEET_NAME);
    sh.appendRow(NEU_COLUMNS.map(function (c) { return c[1]; }));
    sh.setFrozenRows(1);
  }
  sh.appendRow(NEU_COLUMNS.map(function (c) {
    if (c[0] === 'year') return yearLabel;
    if (c[0] === 'submittedAt') return params.submittedAt || new Date().toISOString();
    var v = params[c[0]] || '';
    // Giữ nguyên số điện thoại / mã có số 0 đầu
    if (c[0] === 'phone' || c[0] === 'zalo' || c[0] === 'studentId' || c[0] === 'accountNo' || c[0] === 'referralCode') v = v ? "'" + v : '';
    return v;
  }));
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({status:'ok', message:'KBSV NextGen Lead API running'}))
    .setMimeType(ContentService.MimeType.JSON);
}
