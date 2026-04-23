/**
 * 語彙データの統合エントリポイント
 *  - 日常生活 / 教師 / 管理職 の3カテゴリを1つの配列に統合
 *  - 将来の追加カテゴリ（事務職 / 販売職 / 運転職 など）はここに追記するだけでOK
 */
import { DAILY_VOCABULARY } from './daily.js'
import { TEACHER_VOCABULARY } from './teacher.js'
import { MANAGER_VOCABULARY } from './manager.js'

export const ALL_VOCABULARY = [
  ...DAILY_VOCABULARY,
  ...TEACHER_VOCABULARY,
  ...MANAGER_VOCABULARY,
]

/** カテゴリ定義（UI表示用） */
export const CATEGORY_LABELS = {
  daily: '日常生活',
  teacher: '教師',
  manager: '管理職',
}

export const CATEGORY_ORDER = ['daily', 'teacher', 'manager']

/** id で語彙を引く（O(1)） */
const _byId = new Map(ALL_VOCABULARY.map((v) => [v.id, v]))
export function getVocabularyById(id) {
  return _byId.get(id) ?? null
}

/**
 * 裏面（表記）表示用テキストを組み立てる
 *  - カタカナ語: カタカナのみ（1行）
 *  - 通常語    : 漢字 + ひらがな（2行）
 *  - ひらがなのみ語 : ひらがな1行
 * 返り値: { main, reading } （reading は null 可）
 */
export function getDisplayTexts(item) {
  if (!item) return { main: '', reading: null }
  if (item.surfaceKatakana) {
    return { main: item.surfaceKatakana, reading: null }
  }
  const main = item.surfaceKanji ?? item.surfaceHiragana ?? ''
  const reading = item.surfaceHiragana && item.surfaceHiragana !== main ? item.surfaceHiragana : null
  return { main, reading }
}

/** カテゴリ別に取得 */
export function getVocabularyByCategory(categoryType) {
  return ALL_VOCABULARY.filter((v) => v.categoryType === categoryType)
}
