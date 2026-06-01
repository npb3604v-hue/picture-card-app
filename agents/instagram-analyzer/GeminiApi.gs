/**
 * GeminiApi.gs
 * Google Generative Language API（Gemini）ラッパー。
 * APIキーは Google AI Studio (https://aistudio.google.com/apikey) で発行。
 */

/**
 * Gemini にプロンプトを投げてテキスト応答を得る。
 * @param {string} prompt
 * @param {Object} [opts] { json: boolean } trueでJSON出力を要求
 * @return {string} 応答テキスト
 */
function callGemini_(prompt, opts) {
  opts = opts || {};
  const key = getGeminiKey_();
  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${CONFIG.GEMINI_MODEL}:generateContent?key=${encodeURIComponent(key)}`;

  const generationConfig = { temperature: 0.4 };
  if (opts.json) generationConfig.responseMimeType = 'application/json';

  const payload = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: generationConfig,
  };

  const res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });
  const code = res.getResponseCode();
  const text = res.getContentText();
  let json;
  try {
    json = JSON.parse(text);
  } catch (e) {
    throw new Error(`Gemini レスポンス解析失敗 (HTTP ${code}): ${text}`);
  }
  if (code >= 400 || json.error) {
    const msg = json.error ? json.error.message : text;
    throw new Error(`Gemini エラー (HTTP ${code}): ${msg}`);
  }
  const candidate = (json.candidates && json.candidates[0]) || {};
  const parts = (candidate.content && candidate.content.parts) || [];
  const out = parts.map((p) => p.text || '').join('').trim();
  if (!out) throw new Error(`Gemini から空の応答が返りました: ${text}`);
  return out;
}

/**
 * Gemini にJSON応答を要求し、パースして返す。
 * 解析に失敗した場合は {} を返さずエラーにせず、_raw に生テキストを入れて返す。
 */
function callGeminiJson_(prompt) {
  const raw = callGemini_(prompt, { json: true });
  try {
    return JSON.parse(raw);
  } catch (e) {
    // ```json ... ``` で囲まれている場合のフォールバック
    const m = raw.match(/\{[\s\S]*\}/);
    if (m) {
      try { return JSON.parse(m[0]); } catch (e2) { /* fallthrough */ }
    }
    return { _raw: raw };
  }
}
