/**
 * Config.gs
 * エージェント全体の設定。
 *
 * 機密値（アクセストークン・APIキー）はコードに直書きせず、
 * スクリプトプロパティ（プロジェクトの設定 > スクリプトプロパティ）に保存する。
 * 設定方法は SETUP_ja.md / README.md を参照。
 */

/** スクリプトプロパティのキー名 */
const PROP_KEYS = {
  IG_ACCESS_TOKEN: 'IG_ACCESS_TOKEN', // Instagram Graph API の長期アクセストークン
  IG_USER_ID: 'IG_USER_ID',           // 自社IGビジネスアカウントのID（数値）
  GEMINI_API_KEY: 'GEMINI_API_KEY',   // Google AI Studio で発行する Gemini APIキー
  SPREADSHEET_ID: 'SPREADSHEET_ID',   // 出力先スプレッドシートID（空ならコンテナ／新規作成）
};

/** 定数設定（コードで管理してよい値） */
const CONFIG = {
  // 自社アカウントのユーザー名（参考・表示用）
  OWN_USERNAME: 'kamata_reha',

  // Instagram Graph API のバージョン
  GRAPH_API_VERSION: 'v21.0',

  // 取得する自社・競合の直近投稿数の上限
  MEDIA_LIMIT: 25,

  // Gemini モデル名（必要に応じて変更可: gemini-2.5-flash / gemini-2.5-pro 等）
  GEMINI_MODEL: 'gemini-2.5-flash',

  // スプレッドシートのシート名
  SHEETS: {
    DASHBOARD: '実行ログ',
    OWN_POLICY: '自社方針分析',
    COMPETITOR: '競合分析',
    COMPETITOR_LIST: '競合リスト設定',
    RAW_OWN_MEDIA: '生データ_自社投稿',
  },

  // 定期実行の曜日・時刻（時間トリガー）
  TRIGGER: {
    WEEKDAY: ScriptApp.WeekDay.MONDAY, // 毎週月曜
    HOUR: 8,                            // 8時台（Asia/Tokyo）
  },
};

/** スクリプトプロパティから値を取得（未設定ならエラー or 既定値） */
function getProp_(key, opts) {
  opts = opts || {};
  const value = PropertiesService.getScriptProperties().getProperty(key);
  if (value == null || value === '') {
    if (opts.required) {
      throw new Error(
        `スクリプトプロパティ "${key}" が未設定です。` +
        `プロジェクトの設定 > スクリプトプロパティ で設定してください。`
      );
    }
    return opts.default != null ? opts.default : '';
  }
  return value;
}

function getAccessToken_() { return getProp_(PROP_KEYS.IG_ACCESS_TOKEN, { required: true }); }
function getIgUserId_()   { return getProp_(PROP_KEYS.IG_USER_ID, { required: true }); }
function getGeminiKey_()  { return getProp_(PROP_KEYS.GEMINI_API_KEY, { required: true }); }
function getSpreadsheetId_() { return getProp_(PROP_KEYS.SPREADSHEET_ID, { required: false }); }
