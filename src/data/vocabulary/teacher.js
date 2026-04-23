/**
 * 教師語彙セット（30語）
 *
 * 設計方針
 *  - 40〜59歳、小中学校の教師を想定
 *  - A: 一目でわかる具体語（絵カード単独で機能）
 *  - B: ヒント併用で扱う業務語（STが意味ヒントを与えながら使用）
 *  - 優先場面: 授業 / 保護者対応 / 書類・記録 / 学校生活
 */
export const TEACHER_VOCABULARY = [
  // ── A: 具体語（授業・教室）
  { id: 't-blackboard',  surfaceKanji: '黒板',     surfaceHiragana: 'こくばん',    sceneTags: ['lesson'], difficulty: 1, abstract: false },
  { id: 't-chalk',       surfaceKanji: 'チョーク', surfaceKatakana: 'チョーク',    sceneTags: ['lesson'], difficulty: 1, abstract: false },
  { id: 't-textbook',    surfaceKanji: '教科書',   surfaceHiragana: 'きょうかしょ', sceneTags: ['lesson'], difficulty: 1, abstract: false },
  { id: 't-notebook',    surfaceKanji: 'ノート',   surfaceKatakana: 'ノート',      sceneTags: ['lesson'], difficulty: 1, abstract: false },
  { id: 't-pencil',      surfaceKanji: '鉛筆',     surfaceHiragana: 'えんぴつ',    sceneTags: ['lesson'], difficulty: 1, abstract: false },
  { id: 't-eraser',      surfaceKanji: '消しゴム', surfaceHiragana: 'けしゴム',    sceneTags: ['lesson'], difficulty: 1, abstract: false },
  { id: 't-print',       surfaceKanji: 'プリント', surfaceKatakana: 'プリント',    sceneTags: ['lesson'], difficulty: 1, abstract: false },
  { id: 't-homework',    surfaceKanji: '宿題',     surfaceHiragana: 'しゅくだい',  sceneTags: ['lesson'], difficulty: 1, abstract: false },
  { id: 't-test',        surfaceKanji: 'テスト',   surfaceKatakana: 'テスト',      sceneTags: ['lesson'], difficulty: 1, abstract: false },
  { id: 't-classroom',   surfaceKanji: '教室',     surfaceHiragana: 'きょうしつ',  sceneTags: ['lesson'], difficulty: 1, abstract: false },
  { id: 't-desk',        surfaceKanji: '机',       surfaceHiragana: 'つくえ',      sceneTags: ['lesson'], difficulty: 1, abstract: false },
  { id: 't-student',     surfaceKanji: '生徒',     surfaceHiragana: 'せいと',      sceneTags: ['lesson'], difficulty: 1, abstract: false },
  { id: 't-school',      surfaceKanji: '学校',     surfaceHiragana: 'がっこう',    sceneTags: ['lesson'], difficulty: 1, abstract: false },

  // ── A: 具体語（学校生活）
  { id: 't-lunch',       surfaceKanji: '給食',     surfaceHiragana: 'きゅうしょく', sceneTags: ['school-life'], difficulty: 1, abstract: false },
  { id: 't-staffroom',   surfaceKanji: '職員室',   surfaceHiragana: 'しょくいんしつ', sceneTags: ['school-life'], difficulty: 2, abstract: false },
  { id: 't-sports-day',  surfaceKanji: '運動会',   surfaceHiragana: 'うんどうかい', sceneTags: ['school-life'], difficulty: 2, abstract: false },

  // ── A: 具体語（保護者・書類）
  { id: 't-parent',      surfaceKanji: '保護者',   surfaceHiragana: 'ほごしゃ',    sceneTags: ['parent'], difficulty: 2, abstract: false },
  { id: 't-interview',   surfaceKanji: '面談',     surfaceHiragana: 'めんだん',    sceneTags: ['parent'], difficulty: 2, abstract: false },
  { id: 't-phone',       surfaceKanji: '電話',     surfaceHiragana: 'でんわ',      sceneTags: ['parent'], difficulty: 1, abstract: false },
  { id: 't-schedule',    surfaceKanji: '時間割',   surfaceHiragana: 'じかんわり',  sceneTags: ['document'], difficulty: 2, abstract: false },
  { id: 't-grade',       surfaceKanji: '成績',     surfaceHiragana: 'せいせき',    sceneTags: ['document'], difficulty: 2, abstract: false },
  { id: 't-plan',        surfaceKanji: '指導案',   surfaceHiragana: 'しどうあん',  sceneTags: ['document'], difficulty: 3, abstract: false },
  { id: 't-report',      surfaceKanji: '通知表',   surfaceHiragana: 'つうちひょう', sceneTags: ['document'], difficulty: 3, abstract: false },

  // ── B: ヒント併用で扱う業務語
  { id: 't-pta',         surfaceKanji: '保護者会', surfaceHiragana: 'ほごしゃかい', sceneTags: ['parent'], difficulty: 3, abstract: true },
  { id: 't-absence',     surfaceKanji: '欠席連絡', surfaceHiragana: 'けっせきれんらく', sceneTags: ['parent'], difficulty: 3, abstract: true },
  { id: 't-consult',     surfaceKanji: '相談',     surfaceHiragana: 'そうだん',    sceneTags: ['parent'], difficulty: 3, abstract: true },
  { id: 't-eval',        surfaceKanji: '評価表',   surfaceHiragana: 'ひょうかひょう', sceneTags: ['document'], difficulty: 3, abstract: true },
  { id: 't-newsletter',  surfaceKanji: '学年だより', surfaceHiragana: 'がくねんだより', sceneTags: ['document'], difficulty: 3, abstract: true },
  { id: 't-attendance',  surfaceKanji: '出席簿',   surfaceHiragana: 'しゅっせきぼ', sceneTags: ['document'], difficulty: 3, abstract: true },
  { id: 't-notice',      surfaceKanji: '連絡プリント', surfaceHiragana: 'れんらくプリント', sceneTags: ['parent', 'document'], difficulty: 3, abstract: true },
].map((item) => ({
  ...item,
  categoryType: 'teacher',
  occupationTags: ['teacher'],
  ageTags: ['30s', '40s', '50s', '60s'],
  imageUrl: null,
}))
