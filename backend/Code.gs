/**
 * Peer-evaluation backend — Google Apps Script bound to a Google Sheet.
 * Every entry is kept as its own row in the "Ratings" sheet, with a timestamp.
 * If the same name + group rates the same group again, the earlier row stays but its
 * Status changes from "Current" to "Replaced".
 * No grades or results are ever sent back to the page — they are only in this Sheet.
 */
const SHEET_NAME = "Ratings";
const CLASS_CODE = "";   // must match classCode in config.js ("" = no code)
const DEADLINE = new Date("2026-12-08T11:50:00-05:00");  // no submits or changes after this (EST)
const CRITERIA = ["question", "interest", "understand", "insight", "follow", "convincing", "lessons", "delivery"];
const MAX = { question: 5, interest: 5, understand: 10, insight: 10, follow: 5, convincing: 5, lessons: 5, delivery: 5 };
const HEADER = ["Timestamp", "Name", "Rater group", "Rated group"].concat(CRITERIA, ["Total", "Comment", "Status"]);
const STATUS_COL = HEADER.length;

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.setFrozenRows(1); }
  // (re)write the header so a sheet made by an older version of this script gains the Status column
  if (sh.getRange(1, STATUS_COL).getValue() !== "Status") sh.getRange(1, 1, 1, HEADER.length).setValues([HEADER]);
  return sh;
}

const norm_ = s => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
const json_ = obj => ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);

function rows_() {
  const values = sheet_().getDataRange().getValues();
  values.shift();
  return values.map((r, i) => ({
    row: i + 2,
    name: r[1], group: Number(r[2]), target: Number(r[3]),
    status: r[STATUS_COL - 1] || "Current"   // rows saved before this version count as Current
  }));
}

// The script only accepts ratings. It never sends any ratings or results back to the page.
function doGet() {
  return json_({ ok: false, error: "Results are not available." });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (new Date() > DEADLINE) return json_({ ok: false, error: "Rating closed at 11:50 AM EST on Dec 8 – answers can no longer be changed" });
    const d = JSON.parse(e.postData.contents);
    if (CLASS_CODE && d.code !== CLASS_CODE) return json_({ ok: false, error: "Wrong class code" });
    const name = String(d.name || "").trim();
    const group = Number(d.group), target = Number(d.target);
    if (!name || !group || !target) return json_({ ok: false, error: "Missing name or group" });
    if (group === target) return json_({ ok: false, error: "You cannot rate your own group" });

    const scores = CRITERIA.map(c => {
      const v = Number(d.scores && d.scores[c]);
      if (!(v >= 1 && v <= MAX[c] && Number.isInteger(v))) throw new Error("Invalid score for " + c);
      return v;
    });
    const total = scores.reduce((a, b) => a + b, 0);
    const line = [new Date(), name, group, target].concat(scores, [total, String(d.comment || "").slice(0, 2000), "Current"]);

    const sh = sheet_();
    rows_().filter(r => norm_(r.name) === norm_(name) && r.group === group && r.target === target && r.status !== "Replaced")
      .forEach(r => sh.getRange(r.row, STATUS_COL).setValue("Replaced"));
    sh.appendRow(line);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err.message || err) });
  } finally {
    lock.releaseLock();
  }
}
