/**
 * Analyzer.gs
 * 取得データの定量集計 ＋ Gemini による定性分析（方針分析・競合比較）。
 */

/**
 * 投稿リストから定量指標を集計。
 * @param {Array} mediaList 投稿配列（like_count, comments_count, timestamp を含む）
 * @param {number} followersCount フォロワー数（エンゲージメント率算出用）
 */
function computeStats_(mediaList, followersCount) {
  const items = (mediaList || []).filter((m) => m && m.timestamp);
  if (items.length === 0) {
    return { count: 0, avgLikes: 0, avgComments: 0, engagementRate: 0, postsPerWeek: 0 };
  }
  let likes = 0;
  let comments = 0;
  items.forEach((m) => {
    likes += Number(m.like_count) || 0;
    comments += Number(m.comments_count) || 0;
  });
  const avgLikes = likes / items.length;
  const avgComments = comments / items.length;

  const times = items.map((m) => new Date(m.timestamp).getTime()).sort((a, b) => a - b);
  const spanDays = Math.max(1, (times[times.length - 1] - times[0]) / 86400000);
  const postsPerWeek = items.length / (spanDays / 7);

  const engagementRate =
    followersCount > 0 ? ((avgLikes + avgComments) / followersCount) * 100 : 0;

  return {
    count: items.length,
    avgLikes: round_(avgLikes, 1),
    avgComments: round_(avgComments, 1),
    engagementRate: round_(engagementRate, 2),
    postsPerWeek: round_(postsPerWeek, 1),
  };
}

function round_(n, digits) {
  const f = Math.pow(10, digits);
  return Math.round(n * f) / f;
}

/** 投稿配列をプロンプト用にコンパクトな文字列へ整形 */
function summarizeMediaForPrompt_(mediaList) {
  return (mediaList || [])
    .slice(0, CONFIG.MEDIA_LIMIT)
    .map((m, i) => {
      const cap = (m.caption || '').replace(/\s+/g, ' ').slice(0, 200);
      const date = m.timestamp ? m.timestamp.slice(0, 10) : '';
      return `${i + 1}. [${m.media_type || ''}/${date}] いいね${m.like_count || 0} コメント${m.comments_count || 0} | ${cap}`;
    })
    .join('\n');
}

/**
 * 自社アカウントの「運用方針」を分析。
 * @return {Object} 方針サマリ等のJSON
 */
function analyzeOwnPolicy_(profile, media) {
  const stats = computeStats_(media, profile.followers_count);
  const prompt =
`あなたはSNSマーケティングの専門家です。以下はリハビリ／医療福祉系のInstagramビジネスアカウントの公開情報です。
このアカウントの「運用方針」を読み取り、改善提案までを日本語で分析してください。

# アカウント
ユーザー名: ${profile.username}
名前: ${profile.name || ''}
プロフィール文: ${profile.biography || ''}
フォロワー数: ${profile.followers_count}
投稿総数: ${profile.media_count}

# 直近投稿の定量指標
平均いいね: ${stats.avgLikes} / 平均コメント: ${stats.avgComments} / 推定エンゲージメント率: ${stats.engagementRate}% / 投稿頻度: 週${stats.postsPerWeek}回

# 直近投稿（新しい順）
${summarizeMediaForPrompt_(media)}

以下のJSON形式のみで出力してください（前置き・コードブロック不要）:
{
  "concept": "アカウントのコンセプト・世界観を1〜2文で",
  "target": "想定ターゲット層",
  "themes": ["主な投稿テーマを3〜6個"],
  "tone": "投稿のトーン＆マナー",
  "strengths": ["強みを2〜4個"],
  "weaknesses": ["弱み・課題を2〜4個"],
  "suggestions": ["具体的な改善提案を3〜5個"]
}`;

  const result = callGeminiJson_(prompt);
  result._stats = stats;
  return result;
}

/**
 * 競合1社を自社と比較分析。
 * @return {Object} 比較分析JSON（+ _stats）
 */
function analyzeCompetitor_(own, competitor) {
  const compStats = computeStats_(competitor.media, competitor.followers_count);
  const ownStats = computeStats_(own.media, own.profile.followers_count);

  const prompt =
`あなたはSNSマーケティングの専門家です。自社アカウントと競合アカウントを比較し、自社が学ぶべき点を日本語で分析してください。

# 自社（${own.profile.username}）
フォロワー: ${own.profile.followers_count} / 平均いいね: ${ownStats.avgLikes} / 推定エンゲージメント率: ${ownStats.engagementRate}% / 投稿頻度: 週${ownStats.postsPerWeek}回
プロフィール文: ${own.profile.biography || ''}

# 競合（${competitor.username}）
名前: ${competitor.name || ''}
プロフィール文: ${competitor.biography || ''}
フォロワー: ${competitor.followers_count} / 投稿総数: ${competitor.media_count}
平均いいね: ${compStats.avgLikes} / 平均コメント: ${compStats.avgComments} / 推定エンゲージメント率: ${compStats.engagementRate}% / 投稿頻度: 週${compStats.postsPerWeek}回

# 競合の直近投稿
${summarizeMediaForPrompt_(competitor.media)}

以下のJSON形式のみで出力してください（前置き・コードブロック不要）:
{
  "content_tendency": "競合のコンテンツ傾向（テーマ・形式・訴求）",
  "strengths": "競合の強み・うまくやっている点",
  "differentiation": "自社との違い・自社が差別化できるポイント",
  "learnings": ["自社が取り入れるべき具体的施策を2〜4個"]
}`;

  const result = callGeminiJson_(prompt);
  result._stats = compStats;
  return result;
}
