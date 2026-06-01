/**
 * SheetWriter.gs
 * 出力先スプレッドシートの管理と書き込み。
 */

/** 出力先スプレッドシートを取得（プロパティ未設定なら新規作成しIDを保存） */
function getSpreadsheet_() {
  let id = getSpreadsheetId_();
  if (id) {
    return SpreadsheetApp.openById(id);
  }
  // コンテナにバインドされていればそれを使う
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;

  // どちらも無ければ新規作成
  const ss = SpreadsheetApp.create('Instagram運用分析（kamata_reha）');
  PropertiesService.getScriptProperties().setProperty(PROP_KEYS.SPREADSHEET_ID, ss.getId());
  Logger.log('スプレッドシートを新規作成しました: ' + ss.getUrl());
  return ss;
}

/** 指定シートを取得（無ければ作成）。ヘッダー未設定なら設定 */
function ensureSheet_(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  if (headers && sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#f0f0f0');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** 全シートの初期化（ヘッダー作成・競合リスト雛形） */
function ensureAllSheets_() {
  const ss = getSpreadsheet_();
  const S = CONFIG.SHEETS;

  ensureSheet_(ss, S.DASHBOARD, ['日時', 'ステータス', 'メッセージ']);

  ensureSheet_(ss, S.OWN_POLICY, [
    '日時', 'フォロワー数', '投稿総数', '平均いいね', 'エンゲージ率(%)', '投稿頻度(週)',
    'コンセプト', 'ターゲット', '投稿テーマ', 'トーン', '強み', '弱み・課題', '改善提案',
  ]);

  ensureSheet_(ss, S.COMPETITOR, [
    '日時', '競合', 'フォロワー数', '投稿総数', '平均いいね', '平均コメント', 'エンゲージ率(%)',
    '投稿頻度(週)', 'コンテンツ傾向', '競合の強み', '差別化ポイント', '学べる施策',
  ]);

  const list = ensureSheet_(ss, S.COMPETITOR_LIST, ['競合ユーザー名(@なし)', 'メモ']);
  if (list.getLastRow() === 1) {
    list.getRange(2, 1, 1, 2).setValues([['competitor_account_example', 'ここに競合のIGユーザー名を1行ずつ入力']]);
  }

  ensureSheet_(ss, S.RAW_OWN_MEDIA, [
    '取得日時', '投稿日', '種別', 'いいね', 'コメント', 'キャプション', 'URL',
  ]);

  return ss;
}

/** 競合リストシートからユーザー名一覧を読む */
function readCompetitorUsernames_() {
  const ss = getSpreadsheet_();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.COMPETITOR_LIST);
  if (!sheet || sheet.getLastRow() < 2) return [];
  const values = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues();
  return values
    .map((r) => String(r[0] || '').trim().replace(/^@/, ''))
    .filter((u) => u && u !== 'competitor_account_example');
}

/** ダッシュボードにログ行を追記 */
function logToSheet_(status, message) {
  try {
    const ss = getSpreadsheet_();
    const sheet = ensureSheet_(ss, CONFIG.SHEETS.DASHBOARD, ['日時', 'ステータス', 'メッセージ']);
    sheet.appendRow([new Date(), status, message]);
  } catch (e) {
    Logger.log('ログ書き込み失敗: ' + e);
  }
}

/** 自社方針分析を1行追記 */
function writeOwnPolicy_(now, profile, analysis) {
  const ss = getSpreadsheet_();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.OWN_POLICY);
  const s = analysis._stats || {};
  sheet.appendRow([
    now,
    profile.followers_count,
    profile.media_count,
    s.avgLikes,
    s.engagementRate,
    s.postsPerWeek,
    analysis.concept || analysis._raw || '',
    analysis.target || '',
    joinList_(analysis.themes),
    analysis.tone || '',
    joinList_(analysis.strengths),
    joinList_(analysis.weaknesses),
    joinList_(analysis.suggestions),
  ]);
}

/** 競合分析を1行追記 */
function writeCompetitorRow_(now, competitor, analysis) {
  const ss = getSpreadsheet_();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.COMPETITOR);
  const s = analysis._stats || {};
  sheet.appendRow([
    now,
    competitor.username,
    competitor.followers_count,
    competitor.media_count,
    s.avgLikes,
    s.avgComments,
    s.engagementRate,
    s.postsPerWeek,
    analysis.content_tendency || analysis._raw || '',
    analysis.strengths || '',
    analysis.differentiation || '',
    joinList_(analysis.learnings),
  ]);
}

/** 自社投稿の生データを記録 */
function writeRawOwnMedia_(now, media) {
  const ss = getSpreadsheet_();
  const sheet = ss.getSheetByName(CONFIG.SHEETS.RAW_OWN_MEDIA);
  const rows = (media || []).map((m) => [
    now,
    m.timestamp ? m.timestamp.slice(0, 10) : '',
    m.media_type || '',
    m.like_count || 0,
    m.comments_count || 0,
    (m.caption || '').slice(0, 500),
    m.permalink || '',
  ]);
  if (rows.length) {
    sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
  }
}

/** 配列を箇条書き文字列に */
function joinList_(arr) {
  if (!arr) return '';
  if (!Array.isArray(arr)) return String(arr);
  return arr.map((x) => '・' + x).join('\n');
}
