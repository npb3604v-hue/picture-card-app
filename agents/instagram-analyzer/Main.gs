/**
 * Main.gs
 * エントリポイント・セットアップ・定期実行トリガー。
 *
 * 使い方（初回）:
 *   1) スクリプトプロパティに IG_ACCESS_TOKEN / IG_USER_ID / GEMINI_API_KEY を設定
 *   2) setup() を実行（シート作成＋接続テスト）
 *   3) 競合リスト設定シートに競合のユーザー名を入力
 *   4) runAnalysis() を手動実行して動作確認
 *   5) installWeeklyTrigger() を実行して定期実行を有効化
 */

/**
 * メイン処理: 自社方針分析＋全競合分析を実行し、スプレッドシートへ書き込む。
 * 時間トリガーからもこの関数が呼ばれる。
 */
function runAnalysis() {
  const now = new Date();
  logToSheet_('開始', '分析処理を開始しました');
  try {
    ensureAllSheets_();

    // --- 自社データ取得 ---
    const profile = fetchOwnProfile_();
    const ownMedia = fetchOwnMedia_();
    const own = { profile: profile, media: ownMedia };

    // --- 自社方針分析 ---
    const ownAnalysis = analyzeOwnPolicy_(profile, ownMedia);
    writeOwnPolicy_(now, profile, ownAnalysis);
    writeRawOwnMedia_(now, ownMedia);
    logToSheet_('自社', `自社方針分析を記録（フォロワー${profile.followers_count}）`);

    // --- 競合分析 ---
    const competitors = readCompetitorUsernames_();
    if (competitors.length === 0) {
      logToSheet_('注意', '競合リストが空です。「競合リスト設定」シートにユーザー名を入力してください。');
    }
    let okCount = 0;
    competitors.forEach((username) => {
      try {
        const comp = fetchCompetitor_(username);
        const analysis = analyzeCompetitor_(own, comp);
        writeCompetitorRow_(now, comp, analysis);
        okCount += 1;
        Utilities.sleep(1500); // レート制限への配慮
      } catch (e) {
        logToSheet_('競合エラー', `${username}: ${e.message}`);
      }
    });

    logToSheet_('完了', `競合 ${okCount}/${competitors.length} 件を分析しました`);
  } catch (e) {
    logToSheet_('エラー', e.message);
    throw e;
  }
}

/**
 * 初期セットアップ: シート作成＋各API接続テスト。
 * プロパティ設定後に一度だけ実行する。
 */
function setup() {
  const ss = ensureAllSheets_();
  Logger.log('スプレッドシート: ' + ss.getUrl());

  // Instagram 接続テスト
  try {
    const p = fetchOwnProfile_();
    Logger.log(`✅ Instagram OK: @${p.username} フォロワー${p.followers_count}`);
  } catch (e) {
    Logger.log('❌ Instagram NG: ' + e.message);
  }

  // Gemini 接続テスト
  try {
    const r = callGemini_('「接続OK」とだけ返してください。');
    Logger.log('✅ Gemini OK: ' + r.slice(0, 40));
  } catch (e) {
    Logger.log('❌ Gemini NG: ' + e.message);
  }

  Logger.log('セットアップ完了。競合リスト設定シートに競合ユーザー名を入力してください。');
  return ss.getUrl();
}

/** 定期実行トリガー（毎週）を設置。既存の同名トリガーは置き換える。 */
function installWeeklyTrigger() {
  removeTriggers_();
  ScriptApp.newTrigger('runAnalysis')
    .timeBased()
    .onWeekDay(CONFIG.TRIGGER.WEEKDAY)
    .atHour(CONFIG.TRIGGER.HOUR)
    .inTimezone('Asia/Tokyo')
    .create();
  Logger.log('週次トリガーを設置しました（runAnalysis）。');
}

/** runAnalysis に紐づくトリガーを全削除 */
function removeTriggers_() {
  ScriptApp.getProjectTriggers().forEach((t) => {
    if (t.getHandlerFunction() === 'runAnalysis') ScriptApp.deleteTrigger(t);
  });
}
