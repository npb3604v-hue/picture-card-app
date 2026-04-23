// 単語データ（仮）
// ※ 本リストは「動作確認用のダミー」です。
//    年代区分の粒度・各年代50語の正式リストは別途Claudeに提案させ、差し替えます。
//
// データ構造:
//   id:       一意ID（画像ファイル名と対応: /public/cards/<id>.png）
//   word:     ひらがな表記（カード裏面に表示）
//   category: 年代カテゴリ（将来の絞り込み用）

export const AGE_GROUPS = [
  { id: 'toddler',   label: '幼児前期（2〜3歳）' },
  { id: 'preschool', label: '幼児後期（4〜6歳）' },
  { id: 'lower',     label: '小学低学年（6〜8歳）' },
  { id: 'upper',     label: '小学高学年（9〜12歳）' },
  { id: 'adult',     label: '成人・高齢期' },
]

export const WORDS = [
  // --- 幼児前期 ---
  { id: 'inu',       word: 'いぬ',       category: 'toddler' },
  { id: 'neko',      word: 'ねこ',       category: 'toddler' },
  { id: 'ringo',     word: 'りんご',     category: 'toddler' },
  { id: 'banana',    word: 'ばなな',     category: 'toddler' },
  { id: 'kuruma',    word: 'くるま',     category: 'toddler' },
  { id: 'ball',      word: 'ぼーる',     category: 'toddler' },
  { id: 'kutsu',     word: 'くつ',       category: 'toddler' },
  { id: 'gyunyu',    word: 'ぎゅうにゅう', category: 'toddler' },

  // --- 幼児後期 ---
  { id: 'zou',       word: 'ぞう',       category: 'preschool' },
  { id: 'kirin',     word: 'きりん',     category: 'preschool' },
  { id: 'densha',    word: 'でんしゃ',   category: 'preschool' },
  { id: 'hikouki',   word: 'ひこうき',   category: 'preschool' },
  { id: 'ichigo',    word: 'いちご',     category: 'preschool' },
  { id: 'kasa',      word: 'かさ',       category: 'preschool' },

  // --- 小学低学年 ---
  { id: 'tsukue',    word: 'つくえ',     category: 'lower' },
  { id: 'enpitsu',   word: 'えんぴつ',   category: 'lower' },
  { id: 'tokei',     word: 'とけい',     category: 'lower' },
  { id: 'randoseru', word: 'らんどせる', category: 'lower' },

  // --- 小学高学年 ---
  { id: 'chikyu',    word: 'ちきゅう',   category: 'upper' },
  { id: 'kenbikyo',  word: 'けんびきょう', category: 'upper' },

  // --- 成人・高齢期 ---
  { id: 'shinbun',   word: 'しんぶん',   category: 'adult' },
  { id: 'kyuusu',    word: 'きゅうす',   category: 'adult' },
  { id: 'megane',    word: 'めがね',     category: 'adult' },
  { id: 'tsue',      word: 'つえ',       category: 'adult' },
]
