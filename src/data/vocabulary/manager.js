/**
 * 管理職・事務職語彙セット（30語）
 *
 * 設計方針
 *  - ホワイトカラー復職想定（事務職・管理的職業従事者）
 *  - 抽象語より「物・場面・業務で直接目にする対象」を優先
 *  - 優先場面: 会議 / 報告 / 書類 / 調整 / 備品
 */
export const MANAGER_VOCABULARY = [
  // ── 会議（meeting）
  { id: 'm-meeting',       surfaceKanji: '会議',         surfaceHiragana: 'かいぎ',       sceneTags: ['meeting'], difficulty: 2, abstract: false },
  { id: 'm-agenda',        surfaceKanji: '議題',         surfaceHiragana: 'ぎだい',       sceneTags: ['meeting'], difficulty: 3, abstract: false },
  { id: 'm-minutes',       surfaceKanji: '議事録',       surfaceHiragana: 'ぎじろく',     sceneTags: ['meeting', 'document'], difficulty: 3, abstract: false },
  { id: 'm-projector',     surfaceKanji: 'プロジェクター', surfaceKatakana: 'プロジェクター', sceneTags: ['meeting'], difficulty: 2, abstract: false },
  { id: 'm-whiteboard',    surfaceKanji: 'ホワイトボード', surfaceKatakana: 'ホワイトボード', sceneTags: ['meeting'], difficulty: 2, abstract: false },
  { id: 'm-meeting-room',  surfaceKanji: '会議室',       surfaceHiragana: 'かいぎしつ',   sceneTags: ['meeting'], difficulty: 2, abstract: false },

  // ── 報告・書類（report / document）
  { id: 'm-report',        surfaceKanji: '報告',         surfaceHiragana: 'ほうこく',     sceneTags: ['report'], difficulty: 2, abstract: false },
  { id: 'm-material',      surfaceKanji: '資料',         surfaceHiragana: 'しりょう',     sceneTags: ['report', 'document'], difficulty: 2, abstract: false },
  { id: 'm-document',      surfaceKanji: '書類',         surfaceHiragana: 'しょるい',     sceneTags: ['document'], difficulty: 2, abstract: false },
  { id: 'm-envelope',      surfaceKanji: '封筒',         surfaceHiragana: 'ふうとう',     sceneTags: ['document'], difficulty: 1, abstract: false },
  { id: 'm-mail',          surfaceKanji: 'メール',       surfaceKatakana: 'メール',       sceneTags: ['report'], difficulty: 1, abstract: false },
  { id: 'm-phone',         surfaceKanji: '電話',         surfaceHiragana: 'でんわ',       sceneTags: ['report'], difficulty: 1, abstract: false },

  // ── 承認・署名（approval）
  { id: 'm-stamp',         surfaceKanji: '印鑑',         surfaceHiragana: 'いんかん',     sceneTags: ['approval'], difficulty: 2, abstract: false },
  { id: 'm-sign',          surfaceKanji: 'サイン',       surfaceKatakana: 'サイン',       sceneTags: ['approval'], difficulty: 2, abstract: false },
  { id: 'm-contract',      surfaceKanji: '契約書',       surfaceHiragana: 'けいやくしょ', sceneTags: ['approval', 'document'], difficulty: 3, abstract: false },

  // ── 調整（coordination）
  { id: 'm-schedule',      surfaceKanji: '予定',         surfaceHiragana: 'よてい',       sceneTags: ['coordination'], difficulty: 2, abstract: false },
  { id: 'm-calendar',      surfaceKanji: 'カレンダー',   surfaceKatakana: 'カレンダー',   sceneTags: ['coordination'], difficulty: 1, abstract: false },
  { id: 'm-deadline',      surfaceKanji: '締切',         surfaceHiragana: 'しめきり',     sceneTags: ['coordination'], difficulty: 2, abstract: false },

  // ── 備品（office-item）
  { id: 'm-pc',            surfaceKanji: 'パソコン',     surfaceKatakana: 'パソコン',     sceneTags: ['office-item'], difficulty: 1, abstract: false },
  { id: 'm-printer',       surfaceKanji: 'プリンター',   surfaceKatakana: 'プリンター',   sceneTags: ['office-item'], difficulty: 2, abstract: false },
  { id: 'm-copier',        surfaceKanji: 'コピー機',     surfaceHiragana: 'コピーき',     sceneTags: ['office-item'], difficulty: 2, abstract: false },
  { id: 'm-desk',          surfaceKanji: '机',           surfaceHiragana: 'つくえ',       sceneTags: ['office-item'], difficulty: 1, abstract: false },
  { id: 'm-file',          surfaceKanji: 'ファイル',     surfaceKatakana: 'ファイル',     sceneTags: ['office-item', 'document'], difficulty: 1, abstract: false },
  { id: 'm-stapler',       surfaceKanji: 'ホチキス',     surfaceKatakana: 'ホチキス',     sceneTags: ['office-item'], difficulty: 1, abstract: false },
  { id: 'm-sticky',        surfaceKanji: '付箋',         surfaceHiragana: 'ふせん',       sceneTags: ['office-item'], difficulty: 1, abstract: false },
  { id: 'm-shredder',      surfaceKanji: 'シュレッダー', surfaceKatakana: 'シュレッダー', sceneTags: ['office-item'], difficulty: 2, abstract: false },
  { id: 'm-id-card',       surfaceKanji: '社員証',       surfaceHiragana: 'しゃいんしょう', sceneTags: ['office-item'], difficulty: 2, abstract: false },
  { id: 'm-business-card', surfaceKanji: '名刺',         surfaceHiragana: 'めいし',       sceneTags: ['office-item'], difficulty: 2, abstract: false },
  { id: 'm-office',        surfaceKanji: 'オフィス',     surfaceKatakana: 'オフィス',     sceneTags: ['office-item'], difficulty: 2, abstract: false },
  { id: 'm-adjust',        surfaceKanji: '調整',         surfaceHiragana: 'ちょうせい',   sceneTags: ['coordination'], difficulty: 3, abstract: true },
].map((item) => ({
  ...item,
  categoryType: 'manager',
  occupationTags: ['manager', 'office'],
  ageTags: ['30s', '40s', '50s', '60s'],
  imageUrl: null,
}))
