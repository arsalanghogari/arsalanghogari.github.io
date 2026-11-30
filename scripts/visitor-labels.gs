/**
 * Visitor labels → Google Sheet.
 *
 * Receives the "label yourself" form from arsalanghogari.com and appends one
 * row per submission to the sheet this script is attached to.
 *
 * SETUP (once, in your personal Google account)
 *  1. Create a blank Google Sheet. Name it anything, e.g. "Site visitors".
 *  2. Extensions → Apps Script. Delete what's there, paste this whole file, Save.
 *  3. Deploy → New deployment → gear icon → Web app.
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     Deploy, then approve the permission prompt (it only needs this one sheet).
 *  4. Copy the Web app URL (it ends in /exec) and put it in src/consts.ts:
 *       labelEndpoint: 'https://script.google.com/macros/s/…/exec',
 *
 * If you edit this script later, use Deploy → Manage deployments → Edit →
 * Version: New version, so the same URL keeps working.
 */

const HEADERS = ['When', 'Class', 'Name', 'Email', 'Note', 'Page'];
const CLASSES = ['recruiter', 'engineer', 'friend', 'just looking', 'unlabeled'];

function doPost(e) {
  try {
    const d = JSON.parse((e.postData && e.postData.contents) || '{}');
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([
      new Date(),
      CLASSES.indexOf(d.class) >= 0 ? d.class : 'unlabeled',
      clean(d.name, 80),
      clean(d.email, 120),
      clean(d.note, 600),
      clean(d.page, 80),
    ]);
  } catch (err) {
    // swallow: a bad submission should never surface an error to a visitor
  }
  return ContentService.createTextOutput('ok');
}

// Trim, cap the length, and stop a cell from being read as a formula.
function clean(v, max) {
  const s = String(v == null ? '' : v).trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

// Opening the URL in a browser shows this, which is a handy way to check the deployment.
function doGet() {
  return ContentService.createTextOutput('visitor-labels endpoint is live');
}
