/**
 * 日常生活語彙セット
 *
 * 設計方針
 *  - 40〜59歳、生活期〜復職準備期の失語症患者を想定
 *  - 場面: 家の中 / 玄関 / 洗面・洗濯 / 外出 / 受診 / 食事 / 家族 / 持ち物 / 仕事共通
 *  - 生活実用性重視。最終目標100語に向けた拡張版（現在80語）
 *  - 表記ルール: 漢字＋ひらがな / カタカナ語はカタカナのみ
 */
export const DAILY_VOCABULARY = [
  // ── 家の中（home）
  { id: 'house',         surfaceKanji: '家',       surfaceHiragana: 'いえ',       sceneTags: ['home'], difficulty: 1 },
  { id: 'door',          surfaceKanji: 'ドア',      surfaceKatakana: 'ドア',       sceneTags: ['home'], difficulty: 1 },
  { id: 'chair',         surfaceKanji: '椅子',      surfaceHiragana: 'いす',       sceneTags: ['home'], difficulty: 1 },
  { id: 'desk',          surfaceKanji: '机',        surfaceHiragana: 'つくえ',     sceneTags: ['home'], difficulty: 1 },
  { id: 'bed',           surfaceKanji: 'ベッド',    surfaceKatakana: 'ベッド',     sceneTags: ['home'], difficulty: 1 },
  { id: 'sofa',          surfaceKanji: 'ソファ',    surfaceKatakana: 'ソファ',     sceneTags: ['home'], difficulty: 1 },
  { id: 'tv',            surfaceKanji: 'テレビ',    surfaceKatakana: 'テレビ',     sceneTags: ['home'], difficulty: 1 },
  { id: 'clock',         surfaceKanji: '時計',      surfaceHiragana: 'とけい',     sceneTags: ['home'], difficulty: 1 },
  { id: 'phone',         surfaceKanji: '電話',      surfaceHiragana: 'でんわ',     sceneTags: ['home', 'work-common'], difficulty: 1 },
  { id: 'refrigerator',  surfaceKanji: '冷蔵庫',    surfaceHiragana: 'れいぞうこ', sceneTags: ['home'], difficulty: 2 },
  { id: 'microwave',     surfaceKanji: '電子レンジ', surfaceHiragana: 'でんしレンジ', sceneTags: ['home'], difficulty: 2 },
  { id: 'rice-cooker',   surfaceKanji: '炊飯器',    surfaceHiragana: 'すいはんき', sceneTags: ['home'], difficulty: 2 },
  { id: 'washer',        surfaceKanji: '洗濯機',    surfaceHiragana: 'せんたくき', sceneTags: ['home', 'laundry'], difficulty: 2 },
  { id: 'toilet',        surfaceKanji: 'トイレ',    surfaceKatakana: 'トイレ',     sceneTags: ['home'], difficulty: 1 },
  { id: 'bath',          surfaceKanji: 'お風呂',    surfaceHiragana: 'おふろ',     sceneTags: ['home'], difficulty: 1 },
  { id: 'toothbrush',    surfaceKanji: '歯ブラシ',  surfaceHiragana: 'はぶらし',   sceneTags: ['home'], difficulty: 1 },
  { id: 'towel',         surfaceKanji: 'タオル',    surfaceKatakana: 'タオル',     sceneTags: ['home'], difficulty: 1 },
  { id: 'futon',         surfaceKanji: '布団',      surfaceHiragana: 'ふとん',     sceneTags: ['home'], difficulty: 1 },
  { id: 'mirror',        surfaceKanji: '鏡',        surfaceHiragana: 'かがみ',     sceneTags: ['home'], difficulty: 1 },
  { id: 'curtain',       surfaceKanji: 'カーテン',  surfaceKatakana: 'カーテン',   sceneTags: ['home'], difficulty: 1 },
  { id: 'trash-bin',     surfaceKanji: 'ゴミ箱',    surfaceHiragana: 'ごみばこ',   sceneTags: ['home'], difficulty: 1 },

  // ── 玄関（entrance）
  { id: 'entrance',      surfaceKanji: '玄関',      surfaceHiragana: 'げんかん',   sceneTags: ['entrance'], difficulty: 2 },
  { id: 'shoes',         surfaceKanji: '靴',        surfaceHiragana: 'くつ',       sceneTags: ['entrance', 'outing'], difficulty: 1 },
  { id: 'slippers',      surfaceKanji: 'スリッパ',  surfaceKatakana: 'スリッパ',   sceneTags: ['entrance', 'home'], difficulty: 1 },
  { id: 'intercom',      surfaceKanji: 'インターホン', surfaceKatakana: 'インターホン', sceneTags: ['entrance'], difficulty: 2 },

  // ── 洗面・洗濯（washroom / laundry）
  { id: 'washbasin',     surfaceKanji: '洗面台',    surfaceHiragana: 'せんめんだい', sceneTags: ['washroom'], difficulty: 2 },
  { id: 'soap',          surfaceKanji: '石鹸',      surfaceHiragana: 'せっけん',   sceneTags: ['washroom'], difficulty: 1 },
  { id: 'shampoo',       surfaceKanji: 'シャンプー', surfaceKatakana: 'シャンプー', sceneTags: ['washroom'], difficulty: 1 },
  { id: 'hanger',        surfaceKanji: 'ハンガー',  surfaceKatakana: 'ハンガー',   sceneTags: ['laundry'], difficulty: 1 },
  { id: 'detergent',     surfaceKanji: '洗剤',      surfaceHiragana: 'せんざい',   sceneTags: ['laundry'], difficulty: 2 },

  // ── 外出（outing）
  { id: 'wallet',        surfaceKanji: '財布',      surfaceHiragana: 'さいふ',     sceneTags: ['outing'], difficulty: 1 },
  { id: 'key',           surfaceKanji: '鍵',        surfaceHiragana: 'かぎ',       sceneTags: ['outing'], difficulty: 1 },
  { id: 'glasses',       surfaceKanji: 'めがね',    surfaceHiragana: 'めがね',     sceneTags: ['outing'], difficulty: 1 },
  { id: 'car',           surfaceKanji: '車',        surfaceHiragana: 'くるま',     sceneTags: ['outing'], difficulty: 1 },
  { id: 'bicycle',       surfaceKanji: '自転車',    surfaceHiragana: 'じてんしゃ', sceneTags: ['outing'], difficulty: 1 },
  { id: 'train',         surfaceKanji: '電車',      surfaceHiragana: 'でんしゃ',   sceneTags: ['outing'], difficulty: 1 },
  { id: 'bus',           surfaceKanji: 'バス',      surfaceKatakana: 'バス',       sceneTags: ['outing'], difficulty: 1 },
  { id: 'umbrella',      surfaceKanji: '傘',        surfaceHiragana: 'かさ',       sceneTags: ['outing'], difficulty: 1 },
  { id: 'supermarket',   surfaceKanji: 'スーパー',  surfaceKatakana: 'スーパー',   sceneTags: ['outing'], difficulty: 1 },
  { id: 'mask',          surfaceKanji: 'マスク',    surfaceKatakana: 'マスク',     sceneTags: ['outing', 'medical'], difficulty: 1 },

  // ── 受診（medical）
  { id: 'medicine',      surfaceKanji: '薬',        surfaceHiragana: 'くすり',     sceneTags: ['medical', 'home'], difficulty: 1 },
  { id: 'hospital',      surfaceKanji: '病院',      surfaceHiragana: 'びょういん', sceneTags: ['medical'], difficulty: 1 },
  { id: 'thermometer',   surfaceKanji: '体温計',    surfaceHiragana: 'たいおんけい', sceneTags: ['medical'], difficulty: 2 },
  { id: 'bp-monitor',    surfaceKanji: '血圧計',    surfaceHiragana: 'けつあつけい', sceneTags: ['medical'], difficulty: 2 },
  { id: 'prescription',  surfaceKanji: '処方箋',    surfaceHiragana: 'しょほうせん', sceneTags: ['medical'], difficulty: 2 },
  { id: 'stethoscope',   surfaceKanji: '聴診器',    surfaceHiragana: 'ちょうしんき', sceneTags: ['medical'], difficulty: 2 },

  // ── 食事（food）
  { id: 'rice',          surfaceKanji: 'ご飯',      surfaceHiragana: 'ごはん',     sceneTags: ['food'], difficulty: 1 },
  { id: 'miso-soup',     surfaceKanji: 'みそ汁',    surfaceHiragana: 'みそしる',   sceneTags: ['food'], difficulty: 1 },
  { id: 'bread',         surfaceKanji: 'パン',      surfaceKatakana: 'パン',       sceneTags: ['food'], difficulty: 1 },
  { id: 'egg',           surfaceKanji: '卵',        surfaceHiragana: 'たまご',     sceneTags: ['food'], difficulty: 1 },
  { id: 'fish',          surfaceKanji: '魚',        surfaceHiragana: 'さかな',     sceneTags: ['food'], difficulty: 1 },
  { id: 'vegetables',    surfaceKanji: '野菜',      surfaceHiragana: 'やさい',     sceneTags: ['food'], difficulty: 1 },
  { id: 'water',         surfaceKanji: '水',        surfaceHiragana: 'みず',       sceneTags: ['food'], difficulty: 1 },
  { id: 'green-tea',     surfaceKanji: 'お茶',      surfaceHiragana: 'おちゃ',     sceneTags: ['food'], difficulty: 1 },
  { id: 'milk',          surfaceKanji: '牛乳',      surfaceHiragana: 'ぎゅうにゅう', sceneTags: ['food'], difficulty: 1 },
  { id: 'coffee',        surfaceKanji: 'コーヒー',  surfaceKatakana: 'コーヒー',   sceneTags: ['food'], difficulty: 1 },
  { id: 'apple',         surfaceKanji: 'りんご',    surfaceHiragana: 'りんご',     sceneTags: ['food'], difficulty: 1 },
  { id: 'banana',        surfaceKanji: 'バナナ',    surfaceKatakana: 'バナナ',     sceneTags: ['food'], difficulty: 1 },
  { id: 'chopsticks',    surfaceKanji: '箸',        surfaceHiragana: 'はし',       sceneTags: ['food'], difficulty: 1 },
  { id: 'bowl',          surfaceKanji: '茶碗',      surfaceHiragana: 'ちゃわん',   sceneTags: ['food'], difficulty: 1 },
  { id: 'plate',         surfaceKanji: 'お皿',      surfaceHiragana: 'おさら',     sceneTags: ['food'], difficulty: 1 },
  { id: 'cup',           surfaceKanji: 'コップ',    surfaceKatakana: 'コップ',     sceneTags: ['food'], difficulty: 1 },
  { id: 'spoon',         surfaceKanji: 'スプーン',  surfaceKatakana: 'スプーン',   sceneTags: ['food'], difficulty: 1 },

  // ── 家族（family）
  { id: 'family',        surfaceKanji: '家族',      surfaceHiragana: 'かぞく',     sceneTags: ['family'], difficulty: 1 },
  { id: 'husband',       surfaceKanji: '夫',        surfaceHiragana: 'おっと',     sceneTags: ['family'], difficulty: 1 },
  { id: 'wife',          surfaceKanji: '妻',        surfaceHiragana: 'つま',       sceneTags: ['family'], difficulty: 1 },
  { id: 'child',         surfaceKanji: '子供',      surfaceHiragana: 'こども',     sceneTags: ['family'], difficulty: 1 },
  { id: 'father',        surfaceKanji: '父',        surfaceHiragana: 'ちち',       sceneTags: ['family'], difficulty: 1 },
  { id: 'mother',        surfaceKanji: '母',        surfaceHiragana: 'はは',       sceneTags: ['family'], difficulty: 1 },
  { id: 'grandfather',   surfaceKanji: '祖父',      surfaceHiragana: 'そふ',       sceneTags: ['family'], difficulty: 2 },
  { id: 'grandmother',   surfaceKanji: '祖母',      surfaceHiragana: 'そぼ',       sceneTags: ['family'], difficulty: 2 },

  // ── 持ち物（belongings）
  { id: 'smartphone',    surfaceKanji: 'スマートフォン', surfaceKatakana: 'スマートフォン', sceneTags: ['belongings', 'outing'], difficulty: 1 },
  { id: 'eco-bag',       surfaceKanji: 'エコバッグ', surfaceKatakana: 'エコバッグ', sceneTags: ['belongings', 'outing'], difficulty: 1 },
  { id: 'handkerchief',  surfaceKanji: 'ハンカチ',  surfaceKatakana: 'ハンカチ',   sceneTags: ['belongings'], difficulty: 1 },
  { id: 'tissue',        surfaceKanji: 'ティッシュ', surfaceKatakana: 'ティッシュ', sceneTags: ['belongings', 'home'], difficulty: 1 },

  // ── 仕事共通（work-common）
  { id: 'work-bag',         surfaceKanji: 'かばん',   surfaceHiragana: 'かばん',    sceneTags: ['work-common', 'outing'], difficulty: 1 },
  { id: 'meeting-common',   surfaceKanji: '会議',     surfaceHiragana: 'かいぎ',    sceneTags: ['work-common'], difficulty: 2 },
  { id: 'mail-common',      surfaceKanji: 'メール',   surfaceKatakana: 'メール',    sceneTags: ['work-common'], difficulty: 1 },
  { id: 'document-common',  surfaceKanji: '書類',     surfaceHiragana: 'しょるい',  sceneTags: ['work-common'], difficulty: 1 },
  { id: 'computer-common',  surfaceKanji: 'パソコン', surfaceKatakana: 'パソコン',  sceneTags: ['work-common'], difficulty: 1 },
].map((item) => ({
  ...item,
  categoryType: 'daily',
  occupationTags: [],
  ageTags: ['40s', '50s', '60s'],
  abstract: false,
  imageUrl: null,
}))
