/**
 * InstagramApi.gs
 * Instagram Graph API（Meta）ラッパー。
 *
 * - 自社アカウント: プロフィール・投稿一覧を取得
 * - 競合アカウント: business_discovery で公開データを取得
 *   （競合が「プロアカウント=ビジネス/クリエイター」である必要がある）
 *
 * 参考: https://developers.facebook.com/docs/instagram-platform/instagram-graph-api
 */

/** Graph API のベースURLを組み立てる */
function graphUrl_(path) {
  return `https://graph.facebook.com/${CONFIG.GRAPH_API_VERSION}/${path}`;
}

/** GETリクエスト共通処理（エラーハンドリング込み） */
function graphGet_(path, params) {
  const token = getAccessToken_();
  const query = Object.assign({ access_token: token }, params || {});
  const qs = Object.keys(query)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(query[k])}`)
    .join('&');
  const url = `${graphUrl_(path)}?${qs}`;

  const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  const code = res.getResponseCode();
  const text = res.getContentText();
  let json;
  try {
    json = JSON.parse(text);
  } catch (e) {
    throw new Error(`Graph API のレスポンス解析に失敗 (HTTP ${code}): ${text}`);
  }
  if (code >= 400 || json.error) {
    const msg = json.error ? `${json.error.message} (code=${json.error.code})` : text;
    throw new Error(`Graph API エラー (HTTP ${code}): ${msg}`);
  }
  return json;
}

/** 自社プロフィールを取得 */
function fetchOwnProfile_() {
  const id = getIgUserId_();
  return graphGet_(id, {
    fields: 'username,name,biography,followers_count,follows_count,media_count,profile_picture_url',
  });
}

/** 自社の直近投稿を取得（最大 CONFIG.MEDIA_LIMIT 件） */
function fetchOwnMedia_() {
  const id = getIgUserId_();
  const json = graphGet_(`${id}/media`, {
    fields: 'id,caption,media_type,media_product_type,permalink,timestamp,like_count,comments_count',
    limit: CONFIG.MEDIA_LIMIT,
  });
  return (json.data || []);
}

/**
 * 競合アカウントの公開データを business_discovery で取得。
 * @param {string} username 競合のIGユーザー名（@なし）
 * @return {Object} { username, followers_count, media_count, media: [...] }
 */
function fetchCompetitor_(username) {
  const id = getIgUserId_();
  const fields =
    `business_discovery.username(${username}){` +
    'username,name,biography,followers_count,media_count,' +
    `media.limit(${CONFIG.MEDIA_LIMIT}){caption,media_type,media_product_type,permalink,timestamp,like_count,comments_count}` +
    '}';
  const json = graphGet_(id, { fields: fields });
  const bd = json.business_discovery || {};
  return {
    username: bd.username || username,
    name: bd.name || '',
    biography: bd.biography || '',
    followers_count: bd.followers_count || 0,
    media_count: bd.media_count || 0,
    media: (bd.media && bd.media.data) || [],
  };
}
