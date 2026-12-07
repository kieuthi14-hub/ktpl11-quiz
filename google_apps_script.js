// ==========================================
// MÃ GOOGLE APPS SCRIPT CHO MÔN KTPL 11
// Hỗ trợ:
// 1. Cấp mã đề 121..128 tuần tự theo thứ tự học sinh vào thi trước/sau (LockService)
// 2. Lưu điểm và tra cứu danh sách bài nộp theo thời gian thực
// ==========================================

var EXAM_CODES = ["121", "122", "123", "124", "125", "126", "127", "128"];

function jsonOutput(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var params = (e && e.parameter) ? e.parameter : {};
  var action = String(params.action || "list").trim();

  if (action === "nextCode") {
    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var props = PropertiesService.getScriptProperties();
      var seq = parseInt(props.getProperty("KTPL11_SEQ") || "0", 10);
      if (isNaN(seq) || seq < 0) seq = 0;

      var assignedRaw = props.getProperty("KTPL11_ASSIGNED") || "{}";
      var assigned = {};
      try {
        assigned = JSON.parse(assignedRaw) || {};
      } catch (err) {
        assigned = {};
      }

      var studentKey = String(params.studentKey || "").trim();
      var forceNew = String(params.forceNew || "") === "1";
      var isTestUser = /trai\s*nghiem|test|thu\s*de/i.test(studentKey);

      if (studentKey && !isTestUser && !forceNew && assigned[studentKey]) {
        return jsonOutput({
          ok: true,
          code: assigned[studentKey].code,
          order: assigned[studentKey].order,
          reused: true
        });
      }

      seq = seq + 1;
      var code = EXAM_CODES[(seq - 1) % EXAM_CODES.length];

      if (studentKey && !isTestUser) {
        var keys = Object.keys(assigned);
        if (keys.length >= 400) {
          delete assigned[keys[0]];
        }
        assigned[studentKey] = { code: code, order: seq };
        props.setProperty("KTPL11_ASSIGNED", JSON.stringify(assigned));
      }

      props.setProperty("KTPL11_SEQ", String(seq));
      return jsonOutput({
        ok: true,
        code: code,
        order: seq,
        reused: false
      });
    } finally {
      lock.releaseLock();
    }
  }

  if (action === "resetSeq") {
    var resetLock = LockService.getScriptLock();
    resetLock.waitLock(10000);
    try {
      var resetProps = PropertiesService.getScriptProperties();
      resetProps.setProperty("KTPL11_SEQ", "0");
      resetProps.setProperty("KTPL11_ASSIGNED", "{}");
      return jsonOutput({ ok: true, seq: 0, nextCode: "121" });
    } finally {
      resetLock.releaseLock();
    }
  }

  if (action === "status") {
    var statusProps = PropertiesService.getScriptProperties();
    var currentSeq = parseInt(statusProps.getProperty("KTPL11_SEQ") || "0", 10) || 0;
    var upcomingCode = EXAM_CODES[currentSeq % EXAM_CODES.length];
    return jsonOutput({ ok: true, seq: currentSeq, nextCode: upcomingCode });
  }

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = sheet.getDataRange().getValues();
  var submissions = [];

  for (var i = 1; i < data.length; i++) {
    submissions.push({
      timestamp: data[i][0],
      subCode: data[i][1],
      name: data[i][2],
      className: data[i][3],
      maDe: String(data[i][4] || ""),
      lesson: data[i][5],
      score: data[i][6],
      mcqScore: data[i][7],
      shortScore: data[i][8],
      correctCount: data[i][9],
      wrongSummary: data[i][10],
      shortDetail: data[i][11],
      timeElapsed: data[i][12],
      tabSwitchCount: data[i][13],
      isViolation: String(data[i][14] || "").toUpperCase() === "CÓ"
    });
  }

  return jsonOutput({ submissions: submissions });
}

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Thời gian nộp",
      "Mã nộp bài",
      "Họ và tên học sinh",
      "Lớp",
      "Mã đề",
      "Bài kiểm tra",
      "Điểm số (/10)",
      "Điểm TN (/5)",
      "Điểm TLN (/5)",
      "Số câu đúng",
      "Câu làm sai",
      "Chi tiết trả lời ngắn",
      "Thời gian làm",
      "Số lần rời màn hình",
      "Vi phạm thi"
    ]);
  }

  var data = JSON.parse(e.postData.contents);
  var correctCountText = data.correctCount ? ("'" + String(data.correctCount)) : "";

  sheet.appendRow([
    data.timestamp || new Date().toLocaleString("vi-VN"),
    data.subCode || "",
    data.name || "",
    data.className || "",
    data.maDe ? ("'" + String(data.maDe)) : "",
    data.lesson || "KTTX KTPL 11",
    Number(data.score || 0),
    Number(data.mcqScore || 0),
    Number(data.shortScore || 0),
    correctCountText,
    data.wrongSummary || "",
    data.shortDetail || "",
    data.timeElapsed || "",
    Number(data.tabSwitchCount || 0),
    data.isViolation ? "CÓ" : "KHÔNG"
  ]);

  return jsonOutput({ status: "success" });
}
